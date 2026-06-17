function Analytics() {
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
        Model Analytics
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "20px",
        }}
      >
        <div className="card">
          <h2>Logistic Regression</h2>
          <p>Accuracy: 99.6%</p>
          <p>Precision: 98.0%</p>
          <p>Recall: 100%</p>
          <p>F1 Score: 99%</p>
        </div>

        <div className="card">
          <h2>Decision Tree</h2>
          <p>Accuracy: 94.9%</p>
          <p>Precision: 88.7%</p>
          <p>Recall: 85.7%</p>
          <p>F1 Score: 87.2%</p>
        </div>

        <div className="card">
          <h2>Random Forest</h2>
          <p>Accuracy: 95.8%</p>
          <p>Precision: 95.4%</p>
          <p>Recall: 83.2%</p>
          <p>F1 Score: 88.9%</p>
        </div>
      </div>

      <div
        style={{
          marginTop: "40px",
          background: "white",
          padding: "30px",
          borderRadius: "15px",
        }}
      >
        <h2 style={{ color: "#16a34a" }}>
          🏆 Best Model Selected
        </h2>

        <h1>Logistic Regression</h1>

        <p>
          Based on highest Accuracy, Recall and F1 Score.
        </p>
      </div>

      <div
        style={{
          marginTop: "30px",
          background: "white",
          padding: "30px",
          borderRadius: "15px",
        }}
      >
        <h2>Feature Importance</h2>

        <p>Income ⭐⭐⭐⭐⭐</p>
        <p>Debt ⭐⭐⭐⭐</p>
        <p>Savings ⭐⭐⭐⭐</p>
        <p>Missed Payments ⭐⭐⭐⭐⭐</p>
        <p>Years Employed ⭐⭐⭐</p>
      </div>
    </div>
  );
}

export default Analytics;