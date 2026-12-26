// Rebuild public/og.jpg from the base64 parts in og-source/.
// GitHub stored the image as base64 text, so the parts are joined here.
import { readdirSync, readFileSync, writeFileSync } from "node:fs"

const dir = new URL("../og-source/", import.meta.url)
const base64 = readdirSync(dir)
  .filter((name) => name.startsWith("og.part"))
  .sort()
  .map((name) => readFileSync(new URL(name, dir), "utf8"))
  .join("")
  .replace(/\s+/g, "")

writeFileSync(new URL("../public/og.jpg", import.meta.url), Buffer.from(base64, "base64"))
