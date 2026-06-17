import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Assessment() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    income: "",
    debt: "",
    savings: "",
    loanAmount: "",
    creditCards: "",
    missedPayments: "",
    yearsEmployed: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    navigate("/result");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #dc2626, #ef4444, #f97316, #ec4899)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "800px",
          background: "rgba(255,255,255,0.95)",
          borderRadius: "25px",
          padding: "40px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
          backdropFilter: "blur(10px)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#dc2626",
            fontSize: "38px",
            marginBottom: "10px",
          }}
        >
          Credit Assessment
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#666",
            marginBottom: "35px",
          }}
        >
          Complete the form below to calculate your AI Credit Score
        </p>

        <form onSubmit={handleSubmit}>
          {/* Personal Information */}

          <h2 style={sectionTitle}>Personal Information</h2>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="number"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
            style={inputStyle}
          />

          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          {/* Financial Information */}

          <h2 style={sectionTitle}>Financial Information</h2>

          <input
            type="number"
            name="income"
            placeholder="Annual Income"
            value={formData.income}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="number"
            name="debt"
            placeholder="Existing Debt"
            value={formData.debt}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="number"
            name="savings"
            placeholder="Savings Amount"
            value={formData.savings}
            onChange={handleChange}
            style={inputStyle}
          />

          {/* Credit Information */}

          <h2 style={sectionTitle}>Credit Information</h2>

          <input
            type="number"
            name="loanAmount"
            placeholder="Loan Amount"
            value={formData.loanAmount}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="number"
            name="creditCards"
            placeholder="Number of Credit Cards"
            value={formData.creditCards}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="number"
            name="missedPayments"
            placeholder="Missed Payments"
            value={formData.missedPayments}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="number"
            name="yearsEmployed"
            placeholder="Years Employed"
            value={formData.yearsEmployed}
            onChange={handleChange}
            style={inputStyle}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "16px",
              marginTop: "20px",
              border: "none",
              borderRadius: "12px",
              background: "#dc2626",
              color: "white",
              fontSize: "18px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Calculate Credit Score
          </button>
        </form>
      </div>
    </div>
  );
}

const sectionTitle = {
  color: "#dc2626",
  fontSize: "24px",
  marginTop: "25px",
  marginBottom: "15px",
  borderBottom: "2px solid #fecaca",
  paddingBottom: "10px",
};

const inputStyle = {
  width: "100%",
  padding: "14px",
  marginBottom: "15px",
  border: "1px solid #ddd",
  borderRadius: "12px",
  fontSize: "16px",
  boxSizing: "border-box",
};

export default Assessment;