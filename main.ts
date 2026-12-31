import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const name = readdirSync("/input")[0];
const bytes = readFileSync("/input/" + name);
for (let i = 0; i < bytes.length; i++) {
  const b = bytes[i];
  if ((b >= 65 && b <= 90) || (b >= 97 && b <= 122)) bytes[i] = b ^ 32;
}
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), bytes);
