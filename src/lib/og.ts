/**
 * Build-time Open Graph images (1200×630 PNG) with satori → SVG → sharp → PNG.
 * Runs only during `astro build` / dev requests; nothing ships to the browser.
 */
import { readFileSync } from "node:fs";
import fs from "node:fs/promises";
import path from "node:path";
import satori from "satori";
import sharp from "sharp";

const root = process.cwd();
const fontDir = path.join(root, "node_modules/@fontsource/figtree/files");

let fontsPromise: Promise<{ name: string; data: Buffer; weight: 400 | 600 | 700; style: "normal" }[]> | undefined;
const loadFonts = () =>
  (fontsPromise ??= Promise.all(
    ([400, 600, 700] as const).map(async (weight) => ({
      name: "Figtree",
      data: await fs.readFile(path.join(fontDir, `figtree-latin-${weight}-normal.woff`)),
      weight,
      style: "normal" as const,
    })),
  ));

const C = {
  bg: "#E9F0ED",
  fg: "#050F14",
  muted: "#40545C",
  border: "#CBD9D3",
};

const LOGO_FILE = (name: string) =>
  `data:image/svg+xml;base64,${readFileSync(path.join(root, "src/assets/brand", name)).toString("base64")}`;
const LOGO = LOGO_FILE("flow-nexa-horizontal-black.svg");
const LOGO_LIGHT = LOGO_FILE("flow-nexa-horizontal-dark-bg.svg");

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown, extra: Record<string, unknown> = {}): Node => ({
  type,
  props: { style, children, ...extra },
});

export interface OgOptions {
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** Absolute path to an image shown on the right (optional). */
  imagePath?: string;
  footer?: string;
}

export async function renderOg({ eyebrow, title, subtitle, imagePath, footer = "flownexahere.live" }: OgOptions) {
  let image: string | undefined;
  if (imagePath) {
    try {
      const buf = await sharp(imagePath).resize(520, 520, { fit: "cover", position: "centre" }).jpeg({ quality: 80 }).toBuffer();
      image = `data:image/jpeg;base64,${buf.toString("base64")}`;
    } catch {
      image = undefined;
    }
  }

  const textWidth = image ? 560 : 1040;
  const tree = h(
    "div",
    { width: 1200, height: 630, display: "flex", backgroundColor: C.bg, fontFamily: "Figtree", color: C.fg, padding: 72, position: "relative" },
    [
      h("div", { display: "flex", flexDirection: "column", justifyContent: "space-between", width: textWidth, height: "100%" }, [
        h("div", { display: "flex", alignItems: "center", gap: 16 }, [
          h("img", { width: 247, height: 42 }, undefined, { src: LOGO, width: 247, height: 42 }),
        ]),
        h("div", { display: "flex", flexDirection: "column" }, [
          h("div", { fontSize: 24, fontWeight: 600, color: C.muted }, eyebrow),
          h("div", { fontSize: title.length > 48 ? 50 : 62, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5, marginTop: 18 }, title),
          subtitle ? h("div", { fontSize: 26, color: C.muted, lineHeight: 1.35, marginTop: 22 }, subtitle) : null,
        ].filter(Boolean)),
        h("div", { display: "flex", fontSize: 22, color: C.muted }, footer),
      ]),
      image
        ? h("div", { display: "flex", marginLeft: 48, alignItems: "center" }, [
            h("img", { width: 480, height: 480, borderRadius: 28, border: `2px solid ${C.border}`, objectFit: "cover" }, undefined, {
              src: image,
              width: 480,
              height: 480,
            }),
          ])
        : null,
    ].filter(Boolean),
  );

  const svg = await satori(tree as unknown as Parameters<typeof satori>[0], { width: 1200, height: 630, fonts: await loadFonts() });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}

export const pngResponse = (buf: Buffer) =>
  new Response(new Uint8Array(buf), { headers: { "Content-Type": "image/png" } });

/** Convention: covers live at src/assets/projects/<slug>/cover.png */
export async function coverPathFor(slug: string) {
  for (const ext of ["png", "jpg", "jpeg", "webp"]) {
    const p = path.join(root, "src/assets/projects", slug, `cover.${ext}`);
    try {
      await fs.access(p);
      return p;
    } catch {
      /* try next */
    }
  }
  return undefined;
}

/** Transparent 1200×630 layer with the logo and a headline, one line per sentence. */
export async function renderText(title: string) {
  const lines = title.split(/(?<=\.)\s+/);
  const tree = h("div", { width: 1200, height: 630, display: "flex", flexDirection: "column", padding: 60, fontFamily: "Figtree", color: "#FFFFFF" }, [
    h("img", { width: 247, height: 42 }, undefined, { src: LOGO_LIGHT, width: 247, height: 42 }),
    ...lines.map((line, i) => h("div", { fontSize: 58, fontWeight: 700, lineHeight: 1, letterSpacing: -2.4, marginTop: i ? 4 : 44 }, line)),
  ]);
  const svg = await satori(tree as unknown as Parameters<typeof satori>[0], { width: 1200, height: 630, fonts: await loadFonts() });
  return sharp(Buffer.from(svg)).png().toBuffer();
}
