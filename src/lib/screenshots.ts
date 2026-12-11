import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

const directory = join(process.cwd(), "public", "screenshots");

export function getScreenshots(prefix: string): string[] {
  if (!existsSync(directory)) return [];
  return readdirSync(directory)
    .filter(
      (file) =>
        file.startsWith(`${prefix}-`) && /\.(png|jpe?g|webp)$/i.test(file),
    )
    .sort()
    .map((file) => `/screenshots/${file}`);
}
