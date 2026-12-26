import { useState } from "react";
import { saveAdminSession, readAdminSession } from "./adminAuth.js";
import { useNavigate, Navigate, useLocation } from "react-router-dom";
import { API_URL } from "./config";   // deploy: backend address in one place


const API = API_URL;

function AdminLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Already logged in? Skip the login page.
  if (readAdminSession()) {
    return <Navigate to="/admin" replace />;
  }

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    if (!username.trim() || !password) {
      setError("Please enter username and password.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      if (!res.ok) {
        const msg = await res.text(); // our backend sends errors as plain text
        setError(msg || "Login failed. Please try again.");
        return;
      }
      const data = await res.json(); // success is JSON
      saveAdminSession(data);
      navigate("/admin", { replace: true });
    } catch (err) {
      setError("Cannot reach PadhakuGang right now. Check your internet and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="pg-join pg-login">
      <h1>Mentor Login</h1>
      <p>For PadhakuGang mentors. Students don't need a login: just join a room.</p>
      {location.state?.expired && !error && (
        <p className="pg-login-note" role="status">Your session has expired, please log in again.</p>
      )}
      <form onSubmit={handleLogin}>
        <label htmlFor="mentor-username">Username</label>
        <input id="mentor-username" value={username} onChange={(e) => setUsername(e.target.value)}
          autoComplete="username" autoCapitalize="none" spellCheck="false" />
        <label htmlFor="mentor-password">Password</label>
        <input id="mentor-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password" />
        {error && <p className="pg-login-note error" role="alert">{error}</p>}
        <button type="submit" disabled={loading}>{loading ? "Logging in..." : "Login"}</button>
      </form>
    </main>
  );
}

export default AdminLogin;
