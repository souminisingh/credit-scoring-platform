function Navbar() {
  return (
    <nav
      style={{
        padding: "20px 50px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "white",
      }}
    >
      <h2 style={{ color: "#dc2626" }}>
        CreditAI
      </h2>

      <div>
        <a href="#features">Features</a>
      </div>
    </nav>
  );
}

export default Navbar;