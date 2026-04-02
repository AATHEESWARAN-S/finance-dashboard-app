export default function Insights() {
  return (
    <div
      style={{
        marginTop: "20px",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
        background: "white",
      }}
    >
      {/* Header (same as Transactions) */}
      <div
        style={{
          background: "linear-gradient(90deg, #7c3aed, #a78bfa)",
          color: "white",
          padding: "12px 20px",
        }}
      >
        <h2 style={{ margin: 0 }}>Insights</h2>
      </div>

      {/* Content */}
      <div style={{ padding: "20px" }}>
        <p>
          Top spending category: <strong>Food</strong>
        </p>

        <p style={{ marginTop: "10px", color: "#555" }}>
          You are spending most on Food. Consider reducing it.
        </p>
      </div>
    </div>
  );
}