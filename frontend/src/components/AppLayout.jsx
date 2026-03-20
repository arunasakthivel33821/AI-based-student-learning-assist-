import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../App";

export default function AppLayout({ children }) {
  const { userName, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate("/auth");
  };

  return (
    <div className="layout">
      <div className="global-floating-bg">
        <div className="floating-shape s1">✨</div>
        <div className="floating-shape s2">🎓</div>
        <div className="floating-shape s3">💡</div>
        <div className="floating-shape s4">📚</div>
        <div className="floating-shape s5">⭐</div>
        <div className="floating-shape s6">✏️</div>
        <div className="floating-shape s7">🎯</div>
        <div className="floating-shape s8">🧠</div>
      </div>
      <aside className="sidebar">
        <div className="brand-block" style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
          <div className="brand-mark" style={{
            width: "50px",
            height: "50px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, var(--color-primary), var(--color-secondary))",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "20px",
            fontWeight: "bold",
            boxShadow: "var(--shadow-md)"
          }}>
            SE
          </div>
          <div>
            <h2 style={{ marginBottom: "2px", fontSize: "20px" }}>Smart Education</h2>
            <p className="muted" style={{ margin: 0 }}>Hi, {userName || "Student"}</p>
          </div>
        </div>
        <nav>
          <NavLink to="/dashboard" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "1.2rem" }}>🏠</span>
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/quiz" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "1.2rem" }}>✍️</span>
            <span>Quiz</span>
          </NavLink>
          <NavLink to="/scores" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "1.2rem" }}>🏆</span>
            <span>Score Board</span>
          </NavLink>
          <NavLink to="/key-concepts" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "1.2rem" }}>💡</span>
            <span>Key Concepts</span>
          </NavLink>
          <NavLink to="/previous-papers" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "1.2rem" }}>📄</span>
            <span>Previous Papers</span>
          </NavLink>
        </nav>
        <button className="danger logout-btn" onClick={onLogout}>
          Logout
        </button>
      </aside>
      <main className="content">{children}</main>
    </div>
  );
}
