import { Link } from "react-router-dom";
import {
  FaHome,
  FaChartLine,
  FaUserShield,
  FaClipboardList,
} from "react-icons/fa";

function Sidebar() {
  return (
    <div
      style={{
        width: "260px",
        height: "100vh",
        background: "#b91c1c",
        color: "white",
        padding: "25px",
        position: "fixed",
      }}
    >
      <h1
        style={{
          marginBottom: "40px",
          fontSize: "28px",
        }}
      >
        CreditAI
      </h1>

      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <Link
          to="/dashboard"
          style={{ color: "white", textDecoration: "none" }}
        >
          <FaHome /> Dashboard
        </Link>

        <Link
          to="/assessment"
          style={{ color: "white", textDecoration: "none" }}
        >
          <FaClipboardList /> Assessment
        </Link>

        <Link
          to="/analytics"
          style={{ color: "white", textDecoration: "none" }}
        >
          <FaChartLine /> Analytics
        </Link>

        <Link
          to="/admin"
          style={{ color: "white", textDecoration: "none" }}
        >
          <FaUserShield /> Admin
        </Link>
      </nav>
    </div>
  );
}

export default Sidebar;