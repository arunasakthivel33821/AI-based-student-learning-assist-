import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../api";
import { AuthContext } from "../App";

export default function AuthPage() {
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const onChange = (e) => setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const endpoint = isSignup ? "/auth/signup" : "/auth/login";
      const payload = isSignup ? form : { email: form.email, password: form.password };
      const data = await apiRequest(endpoint, { method: "POST", body: payload });
      login(data.access_token, data.user_name);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrap">
      <div className="floating-icons-container">
        {/* Brain Icon */}
        <div className="floating-app-icon icon-1">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2z"/>
            <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2z"/>
          </svg>
        </div>
        {/* Grad Cap */}
        <div className="floating-app-icon icon-2">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
          </svg>
        </div>
        {/* Book */}
        <div className="floating-app-icon icon-3">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>
          </svg>
        </div>
        {/* Target */}
        <div className="floating-app-icon icon-4">
           <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>
           </svg>
        </div>
        {/* Medal */}
        <div className="floating-app-icon icon-5">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
          </svg>
        </div>
        {/* Laptop */}
        <div className="floating-app-icon icon-6">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="2" y1="20" x2="22" y2="20"/>
          </svg>
        </div>
        {/* SE Text Logo */}
        <div className="floating-app-icon icon-7">
          <span style={{fontSize: "32px", fontWeight: "900", fontFamily: "inherit"}}>SE</span>
        </div>
      </div>
      
      <form className="auth-card" onSubmit={onSubmit}>
        <p className="auth-kicker">AI-Powered Learning Platform</p>
        <h1>{isSignup ? "Create your account" : "Welcome back"}</h1>
        <p className="subtitle">Smart Education – AI Based Student Learning Assistant</p>
        {isSignup && (
          <input name="name" placeholder="Name" value={form.name} onChange={onChange} required />
        )}
        <input
          name="email"
          type="email"
          placeholder="student1@gmail.com"
          value={form.email}
          onChange={onChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={onChange}
          required
        />
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={loading}>
          {loading ? "Please wait..." : isSignup ? "Signup" : "Login"}
        </button>
        <p className="auth-footnote">Secure login • Personalized dashboard • Smarter prep</p>
        <p className="switch">
          {isSignup ? "Already have an account?" : "New here?"}
          <button type="button" className="link-btn" onClick={() => setIsSignup((s) => !s)}>
            {isSignup ? "Login" : "Signup"}
          </button>
        </p>
      </form>
    </div>
  );
}
