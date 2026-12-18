import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

// The share picture shown when a Sheetah link is posted on social media or in
// a message. Built once at build time.
export const alt = "Sheetah: every bit of woo nearby, in one search";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const pub = path.join(process.cwd(), "public", "brand");
  const [photo, eye] = await Promise.all([readFile(path.join(pub, "sheetah.jpg")), readFile(path.join(pub, "eye.png"))]);
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;
  const eyeSrc = `data:image/png;base64,${eye.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#1E0E3B", color: "#FBF7F1" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 64px", flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={eyeSrc} width={56} height={61} alt="" />
            <span style={{ fontSize: 56, fontStyle: "italic", fontWeight: 700 }}>sheetah</span>
          </div>
          <div style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.1, marginTop: 32, maxWidth: 680 }}>Crystals, cortisol, and everything in between.</div>
          <div style={{ fontSize: 26, color: "#C2A14D", marginTop: 28, letterSpacing: 4, textTransform: "uppercase" }}>Free for everyone</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photoSrc} width={420} height={630} alt="" style={{ objectFit: "cover" }} />
      </div>
    ),
    size,
  );
}
