import { useNavigate } from "react-router-dom";

function Result() {
  const navigate = useNavigate();

  // Temporary Dummy Values
  const creditScore = 785;
  const riskLevel = "Low Risk";
  const probability = "94%";

  const getEmoji = () => {
    if (creditScore >= 750) return "😊";
    if (creditScore >= 600) return "😐";
    return "⚠️";
  };

  const getColor = () => {
    if (creditScore >= 750) return "#16a34a";
    if (creditScore >= 600) return "#f59e0b";
    return "#dc2626";
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        padding: "40px",
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "auto",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#dc2626",
            marginBottom: "40px",
          }}
        >
          Credit Assessment Result
        </h1>

        {/* Main Card */}
        <div
          style={{
            background: "white",
            padding: "40px",
            borderRadius: "20px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          }}
        >
          <div
            style={{
              textAlign: "center",
            }}
          >
            <h1
              style={{
                fontSize: "5rem",
              }}
            >
              {getEmoji()}
            </h1>

            <h2>Assessment Complete</h2>

            <p
              style={{
                color: "#666",
              }}
            >
              AI analysis finished successfully
            </p>
          </div>

          {/* Score */}
          <div
            style={{
              marginTop: "40px",
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "20px",
            }}
          >
            <div
              style={{
                background: "#fee2e2",
                padding: "25px",
                borderRadius: "15px",
                textAlign: "center",
              }}
            >
              <h3>Credit Score</h3>

              <h1
                style={{
                  color: "#dc2626",
                }}
              >
                {creditScore}
              </h1>
            </div>

            <div
              style={{
                background: "#fef3c7",
                padding: "25px",
                borderRadius: "15px",
                textAlign: "center",
              }}
            >
              <h3>Probability</h3>

              <h1
                style={{
                  color: "#f59e0b",
                }}
              >
                {probability}
              </h1>
            </div>

            <div
              style={{
                background: "#dcfce7",
                padding: "25px",
                borderRadius: "15px",
                textAlign: "center",
              }}
            >
              <h3>Risk Level</h3>

              <h1
                style={{
                  color: getColor(),
                }}
              >
                {riskLevel}
              </h1>
            </div>
          </div>

          {/* Recommendation */}
          <div
            style={{
              marginTop: "40px",
              background: "#f8fafc",
              padding: "25px",
              borderRadius: "15px",
            }}
          >
            <h2
              style={{
                color: "#dc2626",
              }}
            >
              AI Recommendation
            </h2>

            <p
              style={{
                lineHeight: "1.8",
              }}
            >
              This customer demonstrates strong financial
              stability with low debt burden, healthy savings,
              and a reliable employment history. Loan approval
              is recommended with standard lending terms.
            </p>
          </div>

          {/* Buttons */}
          <div
            style={{
              marginTop: "40px",
              display: "flex",
              justifyContent: "center",
              gap: "20px",
              flexWrap: "wrap",
            }}
          >
            <button
              onClick={() => window.print()}
              style={{
                padding: "14px 30px",
                border: "none",
                borderRadius: "12px",
                background: "#dc2626",
                color: "white",
                cursor: "pointer",
              }}
            >
              Download Report
            </button>

            <button
              onClick={() => navigate("/assessment")}
              style={{
                padding: "14px 30px",
                border: "2px solid #dc2626",
                borderRadius: "12px",
                background: "white",
                color: "#dc2626",
                cursor: "pointer",
              }}
            >
              New Assessment
            </button>

            <button
              onClick={() => navigate("/dashboard")}
              style={{
                padding: "14px 30px",
                border: "none",
                borderRadius: "12px",
                background: "#111827",
                color: "white",
                cursor: "pointer",
              }}
            >
              Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Result;