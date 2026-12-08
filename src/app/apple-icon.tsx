import { ImageResponse } from "next/og";
import { INITIALS } from "@/data/site";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#7C3AED",
          borderRadius: 45,
          color: "#ECFCCB",
          fontSize: 82,
          fontWeight: 700,
          letterSpacing: "-0.04em",
        }}
      >
        {INITIALS}
      </div>
    ),
    { ...size }
  );
}
