// Creates the two Ed25519 keys of the feature rules, once, on the owner's computer:
//   node scripts/policy/keygen.mjs
// The private keys are written to ~/danamus-policy-keys and never printed.
import { generateKeyPairSync } from "node:crypto";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const dir = join(homedir(), "danamus-policy-keys");
mkdirSync(dir, { recursive: true, mode: 0o700 });
const names = ["primary", "backup"];
if (names.some((name) => existsSync(join(dir, `${name}.key`)))) {
  console.error(`Keys already exist in ${dir}: nothing was changed.`);
  process.exit(1);
}
const publicKeys = names.map((name) => {
  const { publicKey, privateKey } = generateKeyPairSync("ed25519");
  writeFileSync(join(dir, `${name}.key`), privateKey.export({ type: "pkcs8", format: "der" }).toString("base64"), {
    mode: 0o600,
    flag: "wx",
  });
  return Buffer.from(publicKey.export({ format: "jwk" }).x, "base64url").toString("base64");
});
console.log(`Private keys saved in ${dir}. Public keys (safe to share):`);
console.log(JSON.stringify(publicKeys));
