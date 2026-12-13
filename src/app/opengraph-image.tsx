import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "Second Sight Technologies — Small business. Big ideas.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const desk = await readFile(path.join(process.cwd(), "src/studio/desk.png"));
  const mark = await readFile(
    path.join(process.cwd(), "public/images/mark.png"),
  );
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#fcf9f8",
        color: "#0e0c0c",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          fontSize: 32,
          letterSpacing: -1,
          marginBottom: 32,
        }}
      >
        <img
          width={40}
          height={42}
          alt=""
          src={"data:image/png;base64," + mark.toString("base64")}
        />
        <span style={{ marginLeft: 16 }}>Second Sight Technologies</span>
      </div>
      <img
        width={680}
        height={274}
        alt=""
        src={"data:image/png;base64," + desk.toString("base64")}
      />
      <div
        style={{
          display: "flex",
          fontSize: 92,
          letterSpacing: -4,
          marginTop: 32,
        }}
      >
        Small business. Big ideas<span style={{ color: "#dd360e" }}>.</span>
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 35,
          color: "#504c4a",
          marginTop: 24,
        }}
      >
        We design and build custom websites and apps.
      </div>
    </div>,
    size,
  );
}
