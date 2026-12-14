import { ImageResponse } from "next/og";
import { LOGO_MARK, LOGO_VIEWBOX, LOGO_WORD } from "@/components/brand/logo-paths";

export const alt = "NTRAVELS: Your Journey Begins Here";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LOGO_VIEWBOX}" width="1010" height="182"><path fill="#fff" fill-rule="evenodd" d="${LOGO_MARK}"/><path fill="#fff" fill-rule="evenodd" d="${LOGO_WORD}"/></svg>`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "linear-gradient(165deg, #03141f 0%, #0b6e7f 68%, #ff7b5c 135%)", color: "#fff" }}>
        <img src={`data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`} width={700} height={126} alt="" />
        <div style={{ marginTop: 52, fontSize: 44, color: "#ffe3bd" }}>Your Journey Begins Here.</div>
        <div style={{ marginTop: 18, fontSize: 26, opacity: 0.8 }}>Tours and travel from Hyderabad</div>
      </div>
    ),
    size,
  );
}
