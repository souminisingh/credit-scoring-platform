import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const cards = [
    { title: "Total Predictions", value: "5,241" },
    { title: "Average Credit Score", value: "742" },
    { title: "Approved", value: "4,185" },
    { title: "Rejected", value: "1,056" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        padding: "40px",
      }}
    >
      <h1
        style={{
          color: "#dc2626",
          marginBottom: "30px",
        }}
      >
        Dashboard
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
        }}
      >
        {cards.map((card) => (
          <div
            key={card.title}
            style={{
              background: "white",
              padding: "25px",
              borderRadius: "15px",
              boxShadow: "0 5px 20px rgba(0,0,0,0.08)",
            }}
          >
            <h3>{card.title}</h3>

            <h1
              style={{
                color: "#dc2626",
              }}
            >
              {card.value}
            </h1>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: "40px",
          display: "grid",
          gridTemplateColumns: "repeat(2,1fr)",
          gap: "25px",
        }}
      >
        <div
          style={{
            background: "white",
            height: "350px",
            borderRadius: "15px",
            padding: "20px",
          }}
        >
          <h2>Risk Distribution</h2>

          <div
            style={{
              marginTop: "40px",
              fontSize: "1.2rem",
            }}
          >
            🟢 Low Risk : 60%
            <br />
            <br />
            🟡 Medium Risk : 25%
            <br />
            <br />
            🔴 High Risk : 15%
          </div>
        </div>

        <div
          style={{
            background: "white",
            height: "350px",
            borderRadius: "15px",
            padding: "20px",
          }}
        >
          <h2>Credit Score Distribution</h2>

          <div
            style={{
              marginTop: "40px",
              fontSize: "1.2rem",
            }}
          >
            800+ : 35%
            <br />
            <br />
            700-799 : 40%
            <br />
            <br />
            Below 700 : 25%
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: "30px",
          display: "flex",
          gap: "15px",
        }}
      >
        <button
          onClick={() => navigate("/assessment")}
          style={{
            padding: "12px 25px",
            background: "#dc2626",
            color: "white",
            border: "none",
            borderRadius: "10px",
          }}
        >
          New Assessment
        </button>

        <button
          onClick={() => navigate("/analytics")}
          style={{
            padding: "12px 25px",
            borderRadius: "10px",
          }}
        >
          Analytics
        </button>
      </div>
    </div>
  );
}

export default Dashboard;