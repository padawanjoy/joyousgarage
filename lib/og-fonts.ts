import { readFile } from "node:fs/promises";
import { join } from "node:path";

const FONT_DIR = join(process.cwd(), "assets/fonts");

export async function ogFonts() {
  const [regular, semibold, bold] = await Promise.all(
    ["Regular", "SemiBold", "Bold"].map((w) =>
      readFile(join(FONT_DIR, `Pretendard-${w}.subset.woff`)),
    ),
  );
  return [
    { name: "Pretendard", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Pretendard", data: semibold, weight: 600 as const, style: "normal" as const },
    { name: "Pretendard", data: bold, weight: 700 as const, style: "normal" as const },
  ];
}
