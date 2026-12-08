import { ImageResponse } from "next/og";
import { HEADLINE, INITIALS, LOCATION, NAME, ROLE_LABEL } from "@/data/site";

export const alt = `${NAME} · ${ROLE_LABEL}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#FBFAFF",
          color: "#1E1B3A",
          border: "1px solid #E7E1F7",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div
              style={{
                width: 88,
                height: 88,
                borderRadius: 22,
                backgroundColor: "#7C3AED",
                color: "#ECFCCB",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 40,
                fontWeight: 700,
                letterSpacing: "-0.03em",
              }}
            >
              {INITIALS}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <div
                style={{
                  fontSize: 34,
                  fontWeight: 700,
                  color: "#1E1B3A",
                  letterSpacing: "-0.02em",
                }}
              >
                {NAME}
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: 22,
                  fontWeight: 600,
                  color: "#5B21B6",
                }}
              >
                {`${ROLE_LABEL} · ${LOCATION}`}
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#ECFCCB",
              color: "#3F6212",
              border: "2px solid #A3E635",
              padding: "10px 22px",
              borderRadius: 999,
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            Portfolio & Case Studies
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            maxWidth: 1020,
          }}
        >
          <div
            style={{
              fontSize: 54,
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: "-0.03em",
              color: "#1E1B3A",
            }}
          >
            {HEADLINE}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #E7E1F7",
            paddingTop: 24,
            fontSize: 22,
            color: "#4B4670",
          }}
        >
          <div>5+ yrs Data, Automation &amp; GenAI · 0 → 1 AI Prototypes</div>
          <div style={{ color: "#7C3AED", fontWeight: 700 }}>Read me as a PRD → /prd</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
