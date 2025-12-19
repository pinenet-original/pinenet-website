"use client";

function CommingSoon() {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        background: 'url("/img/coming-soon-bg.png") center center / cover no-repeat, #222',
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: "24px",
        padding: "0 16px",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <h1 style={{ color: "#fff", fontSize: "48px", textAlign: "center" }}>
        Coming Soon
      </h1>

      <h4 style={{ color: "#D1D5DB", fontSize: "18px", lineHeight: "28px", maxWidth: "640px", textAlign: "center" }}>
        We are working on an updated website. <br/>
        Our focus on reliable delivery and ongoing support remains unchanged.
      </h4>

      <h4 style={{ color: "#D1D5DB", fontSize: "16px", lineHeight: "24px", textAlign: "center" }}>
        Get in touch: <a href="mailto:info@pinenet.io" style={{ color: "#fff" }}>info@pinenet.io</a>
      </h4>
    </div>
  );
}

export default CommingSoon;
