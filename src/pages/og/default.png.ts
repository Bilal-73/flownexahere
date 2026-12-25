import type { APIRoute } from "astro";
import path from "node:path";
import sharp from "sharp";
import { pngResponse, renderText } from "@/lib/og";

/** The opening scene with the logo and headline, 1200×630. */
export const GET: APIRoute = async () => {
  const file = (name: string) => path.join(process.cwd(), "src/assets", name);
  const scene = sharp(file("scenes/evening.png")).resize(1200, 630, { position: "bottom" });
  return pngResponse(
    await scene
      .composite([{ input: await renderText("Messy work in. Finished work out."), top: 0, left: 0 }])
      .png({ compressionLevel: 9, palette: true, quality: 90 })
      .toBuffer(),
  );
};
