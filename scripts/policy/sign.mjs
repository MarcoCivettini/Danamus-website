// Signs policy/rules.json into public/app/policy-v1.json, with today's date.
// Run by .github/workflows/sign-policy.yml; the key is POLICY_SIGNING_KEY.
import { createPrivateKey, createPublicKey, sign } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUTPUT = "public/app/policy-v1.json";
const FEATURES = ["analysis", "export", "selection_export", "favorites", "favorite_videos", "vertical_export"];
const ACCESS = ["off", "update_required", "limited"];

function check(ok, message) {
  if (!ok) throw new Error(message);
}

const rules = JSON.parse(readFileSync("policy/rules.json", "utf8"));
check(rules.schema === 1, "schema must be 1");
check(Number.isSafeInteger(rules.serial) && rules.serial > 0, "serial must be a positive integer");
check(Number.isInteger(rules.leaseDays) && rules.leaseDays >= 1 && rules.leaseDays <= 365, "leaseDays must be 1 to 365");
check(Array.isArray(rules.rules), "rules must be a list");
for (const rule of rules.rules) {
  check(FEATURES.includes(rule.feature), `unknown feature ${rule.feature}`);
  check(ACCESS.includes(rule.access), `unknown access ${rule.access}`);
}
if (existsSync(OUTPUT)) {
  const published = JSON.parse(Buffer.from(JSON.parse(readFileSync(OUTPUT, "utf8")).payload, "base64"));
  check(rules.serial >= published.serial, `serial must not go below ${published.serial}`);
}

check(process.env.POLICY_SIGNING_KEY, "the POLICY_SIGNING_KEY secret is missing");
const privateKey = createPrivateKey({
  key: Buffer.from(process.env.POLICY_SIGNING_KEY.trim(), "base64"),
  format: "der",
  type: "pkcs8",
});
// A wrong secret would publish a file no installed app accepts.
const publicKey = Buffer.from(createPublicKey(privateKey).export({ format: "jwk" }).x, "base64url").toString("base64");
const known = JSON.parse(readFileSync("policy/public-keys.json", "utf8"));
check(known.includes(publicKey), "the secret does not match policy/public-keys.json");

const payload = Buffer.from(JSON.stringify({ ...rules, issuedAt: Math.floor(Date.now() / 1000) }));
mkdirSync("public/app", { recursive: true });
writeFileSync(
  OUTPUT,
  JSON.stringify({ payload: payload.toString("base64"), signature: sign(null, payload, privateKey).toString("base64") }) + "\n"
);
console.log(`signed serial ${rules.serial}`);
