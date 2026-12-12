import { ImageResponse } from "next/og";

export const alt = "ComoCobrar.com — Bóveda CoDi 0% y Calculadoras para Cobrar en México";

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
          backgroundColor: "#F8FAFC",
          padding: "56px 64px",
          border: "12px solid #0D1117",
          fontFamily: "sans-serif",
          color: "#0D1117",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <svg
              width="58"
              height="44"
              viewBox="0 0 553.04 415.83"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill="#16A34A"
                d="M50.31,407.2l196.74-196.75v175.91c0,16.28,13.19,29.47,29.47,29.47,16.28,0,29.47-13.19,29.47-29.47v-217.58s217.59,0,217.59,0c16.28,0,29.47-13.19,29.47-29.47,0-16.28-13.19-29.47-29.47-29.47H29.47C13.19,109.85,0,123.04,0,139.32c0,16.28,13.19,29.47,29.47,29.47h175.9S8.63,365.53,8.63,365.53C2.88,371.28,0,378.83,0,386.37s2.88,15.08,8.63,20.84c11.51,11.51,30.17,11.51,41.68,0Z"
              />
              <circle fill="#16A34A" cx="275.69" cy="29.45" r="29.45" />
            </svg>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                border: "2px solid #CBD5E1",
                backgroundColor: "#FFFFFF",
                borderRadius: "9999px",
                padding: "8px 18px",
                fontSize: "22px",
                fontWeight: 700,
                color: "#475569",
              }}
            >
              by Xiknal • México
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#DCFCE7",
              border: "2px solid #16A34A",
              color: "#15803D",
              borderRadius: "10px",
              padding: "10px 18px",
              fontSize: "22px",
              fontWeight: 800,
            }}
          >
            CoDi 0% Comisión
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              fontSize: "76px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            <span>ComoCobrar</span>
            <span style={{ color: "#16A34A" }}>.com</span>
          </div>

          <p
            style={{
              fontSize: "32px",
              lineHeight: 1.35,
              color: "#475569",
              margin: 0,
              maxWidth: "980px",
            }}
          >
            Calculadoras RESICO/PFAE, tarifas freelance y Bóveda de Entregables con cobro instantáneo CoDi vía Pey.mx.
          </p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              backgroundColor: "#0D1117",
              color: "#FFFFFF",
              borderRadius: "10px",
              padding: "12px 22px",
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            Bóveda CoDi 0%
          </div>
          <div
            style={{
              display: "flex",
              backgroundColor: "#FFFFFF",
              border: "2px solid #CBD5E1",
              color: "#0D1117",
              borderRadius: "10px",
              padding: "12px 22px",
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            Calculadoras MX
          </div>
          <div
            style={{
              display: "flex",
              backgroundColor: "#FFFFFF",
              border: "2px solid #CBD5E1",
              color: "#0D1117",
              borderRadius: "10px",
              padding: "12px 22px",
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            Sin registro
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
