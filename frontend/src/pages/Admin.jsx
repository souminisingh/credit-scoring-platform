function Admin() {
  const users = [
    {
      id: 1,
      name: "John Smith",
      score: 785,
      risk: "Low",
    },
    {
      id: 2,
      name: "David Lee",
      score: 620,
      risk: "Medium",
    },
    {
      id: 3,
      name: "Sarah Wilson",
      score: 480,
      risk: "High",
    },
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
        Admin Panel
      </h1>

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "15px",
          overflowX: "auto",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr
              style={{
                background: "#fee2e2",
              }}
            >
              <th>ID</th>
              <th>Name</th>
              <th>Credit Score</th>
              <th>Risk</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.score}</td>
                <td>{user.risk}</td>

                <td>
                  <button
                    style={{
                      background: "#dc2626",
                      color: "white",
                      border: "none",
                      padding: "8px 12px",
                      borderRadius: "8px",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div
        style={{
          marginTop: "30px",
          display: "flex",
          gap: "15px",
        }}
      >
        <button
          style={{
            background: "#16a34a",
            color: "white",
            border: "none",
            padding: "12px 20px",
            borderRadius: "10px",
          }}
        >
          Export CSV
        </button>

        <button
          style={{
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "12px 20px",
            borderRadius: "10px",
          }}
        >
          Refresh
        </button>
      </div>
    </div>
  );
}

export default Admin;