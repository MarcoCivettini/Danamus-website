/**
 * The hero cut and the looping clips. Videos are requested only after load and
 * play only while in view; with reduced motion nothing starts on its own.
 */
const motion = document.documentElement.classList.contains("motion-ok");

/* Timeline: pauses close up once, the clock drops from 20:00 to 5:00. */
const cut = document.querySelector<HTMLElement>("[data-cut]");
if (cut && motion) {
  const clock = cut.querySelector<HTMLElement>("[data-clock]")!;
  clock.textContent = "20:00";
  setTimeout(() => {
    cut.classList.add("is-cut");
    const start = performance.now();
    const step = (now: number) => {
      const k = Math.min((now - start) / 1400, 1);
      const s = Math.round(1200 - 900 * (1 - (1 - k) ** 3));
      clock.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, 1100);
}

/* Clips: a play/pause button where there is one, autoplay only with motion. */
document.querySelectorAll<HTMLVideoElement>("video[data-autoplay]").forEach((video) => {
  const button = video.parentElement!.querySelector<HTMLButtonElement>("[data-toggle]");
  let userPaused = !motion;
  let inView = false;
  let loaded = document.readyState === "complete";
  const play = () => {
    if (!video.src) video.src = video.dataset.src!;
    video.muted = true;
    void video.play().catch(() => {});
  };
  const update = () => {
    if (inView && loaded && !userPaused) play();
    else if (!inView) video.pause();
  };
  video.addEventListener("loadeddata", () => video.classList.add("is-ready"), { once: true });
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
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; update(); }, { threshold: 0.35 }).observe(video.parentElement!);
  if (!loaded) addEventListener("load", () => { loaded = true; update(); }, { once: true });
});
