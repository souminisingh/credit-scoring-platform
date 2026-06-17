import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Landing() {
  const navigate = useNavigate();

  const stats = [
    { value: "5000+", label: "Credit Assessments" },
    { value: "99.6%", label: "Model Accuracy" },
    { value: "24/7", label: "AI Monitoring" },
    { value: "3", label: "ML Models Compared" },
  ];

  const features = [
    "AI Credit Scoring",
    "Risk Assessment",
    "Financial Insights",
    "PDF Reports",
    "Analytics Dashboard",
    "Admin Management",
  ];

  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <section
        style={{
          minHeight: "90vh",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "60px",
          background:
            "linear-gradient(to right, #ffffff, #fee2e2)",
        }}
      >
        <div style={{ maxWidth: "600px" }}>
          <motion.h1
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            style={{
              fontSize: "4rem",
              color: "#dc2626",
              marginBottom: "20px",
            }}
          >
            AI Powered Credit Scoring Platform
          </motion.h1>

          <p
            style={{
              fontSize: "1.2rem",
              lineHeight: "1.8",
              color: "#444",
            }}
          >
            Predict customer creditworthiness using Machine Learning.
            Generate instant risk scores, financial insights,
            and approval recommendations.
          </p>

          <div
            style={{
              marginTop: "30px",
              display: "flex",
              gap: "20px",
            }}
          >
            <button
              className="red-btn"
              onClick={() => navigate("/assessment")}
            >
              Get Started
            </button>

            <button
              style={{
                padding: "12px 24px",
                border: "2px solid #dc2626",
                borderRadius: "12px",
                background: "white",
                cursor: "pointer",
                fontWeight: "bold",
              }}
              onClick={() => navigate("/dashboard")}
            >
              Dashboard
            </button>
          </div>
        </div>

        <motion.img
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="credit"
          width="350"
        />
      </section>

      {/* STATS */}
      <section
        style={{
          padding: "60px",
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
        }}
      >
        {stats.map((item) => (
          <div className="card" key={item.label}>
            <h1 style={{ color: "#dc2626" }}>{item.value}</h1>
            <p>{item.label}</p>
          </div>
        ))}
      </section>

      {/* FEATURES */}
      <section
        style={{
          padding: "60px",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#dc2626",
            marginBottom: "40px",
          }}
        >
          Powerful Features
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: "25px",
          }}
        >
          {features.map((feature) => (
            <div className="card" key={feature}>
              <h3>{feature}</h3>
              <p>
                Advanced AI-powered tools for credit analysis
                and financial risk management.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        style={{
          background: "#f8fafc",
          padding: "60px",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#dc2626",
            marginBottom: "40px",
          }}
        >
          How It Works
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: "20px",
          }}
        >
          <div className="card">
            <h2>1️⃣</h2>
            <p>Enter Customer Details</p>
          </div>

          <div className="card">
            <h2>2️⃣</h2>
            <p>AI Analyses Financial Data</p>
          </div>

          <div className="card">
            <h2>3️⃣</h2>
            <p>Generate Credit Score</p>
          </div>

          <div className="card">
            <h2>4️⃣</h2>
            <p>Get Recommendation Report</p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section
        style={{
          padding: "60px",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#dc2626",
            marginBottom: "40px",
          }}
        >
          Customer Reviews
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: "20px",
          }}
        >
          <div className="card">
            ⭐⭐⭐⭐⭐
            <p>
              Extremely accurate predictions and a beautiful dashboard.
            </p>
          </div>

          <div className="card">
            ⭐⭐⭐⭐⭐
            <p>
              Easy to use and very useful for credit analysis.
            </p>
          </div>

          <div className="card">
            ⭐⭐⭐⭐⭐
            <p>
              Feels like a real fintech product.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          textAlign: "center",
          background: "#dc2626",
          color: "white",
          padding: "80px",
        }}
      >
        <h1>Ready to Analyze Credit Risk?</h1>

        <button
          style={{
            marginTop: "20px",
            padding: "15px 30px",
            borderRadius: "12px",
            border: "none",
            cursor: "pointer",
            fontWeight: "bold",
          }}
          onClick={() => navigate("/assessment")}
        >
          Start Now
        </button>
      </section>

      <Footer />
    </>
  );
}

export default Landing;