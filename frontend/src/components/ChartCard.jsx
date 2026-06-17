function ChartCard({ title, children }) {
  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "15px",
        boxShadow: "0 5px 20px rgba(0,0,0,0.08)",
      }}
    >
      <h2>{title}</h2>

      <div style={{ marginTop: "20px" }}>
        {children}
      </div>
    </div>
  );
}

export default ChartCard;