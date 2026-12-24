/**
 * Looping clips (video[data-autoplay]): requested only after load, played only
 * while in view; with reduced motion nothing starts on its own. A clip may mark
 * the step it is showing on [data-step] elements of its section.
 */
const motion = document.documentElement.classList.contains("motion-ok");

document.querySelectorAll<HTMLVideoElement>("video[data-autoplay]").forEach((video) => {
  const button = video.parentElement!.querySelector<HTMLButtonElement>("[data-toggle]");
  const steps = [...(video.closest("section")?.querySelectorAll<HTMLElement>("[data-step]") ?? [])];
  let userPaused = !motion;
  let inView = false;
  let loaded = document.readyState === "complete";
  const load = () => {
    if (!video.src) video.src = video.dataset.src!;
  };
  const play = () => {
    load();
    video.muted = true;
    void video.play().catch(() => {});
  };
  const update = () => {
    if (inView && loaded && !userPaused) play();
    else if (!inView) video.pause();
  };
  if (button) {
    button.hidden = false;
    const label = () => {
      button.classList.toggle("is-playing", !video.paused);
      button.setAttribute("aria-label", video.paused ? button.dataset.play! : button.dataset.pause!);
    };
    video.addEventListener("play", label);
    video.addEventListener("pause", label);
    button.addEventListener("click", () => {
      userPaused = !video.paused;
      if (userPaused) video.pause();
      else play();
    });
  }
  if (steps.length) {
    video.addEventListener("timeupdate", () => {
      let current = steps[0];
      for (const s of steps) if (video.currentTime >= Number(s.dataset.step) - 0.1) current = s;
      steps.forEach((s) => s.classList.toggle("is-current", s === current));
    });
    steps.forEach((s) =>
      s.querySelector("button")?.addEventListener("click", () => {
        load();
        video.currentTime = Number(s.dataset.step);
        userPaused = false;
        play();
      }),
    );
  }
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; update(); }, { threshold: 0.35 }).observe(video.parentElement!);
  if (!loaded) addEventListener("load", () => { loaded = true; update(); }, { once: true });
});
