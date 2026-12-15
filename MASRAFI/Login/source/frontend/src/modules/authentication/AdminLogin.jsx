import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../../services/api";
import Brand from "../../components/common/Brand";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [pin, setPin] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await apiRequest("/auth/admin/login", {
        method: "POST",
        body: JSON.stringify({
          username: username.trim(),
          pin,
          password,
        }),
      });

      if (!result.token) {
        throw new Error("Admin login token was not received.");
      }

      localStorage.setItem("adminToken", result.token);

      const adminData = result.user || result.admin;

      if (adminData) {
        localStorage.setItem(
          "adminUser",
          JSON.stringify(adminData)
        );
      }

      navigate("/admin/dashboard");
    } catch (err) {
      setError(err.message || "Admin login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Brand />

        <div className="auth-heading">
          <h1>Admin Login</h1>
          <p>Secure administrator access.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username</label>

            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              placeholder="Enter admin username"
              required
            />
          </div>

          <div className="form-group">
            <label>Admin PIN</label>

            <input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              autoComplete="off"
              placeholder="Enter admin PIN"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              placeholder="Enter admin password"
              required
            />
          </div>

          {error && <p className="auth-error">{error}</p>}

          <button
            type="submit"
            className="primary-button"
            disabled={loading}
          >
            {loading ? "Authenticating..." : "Admin Login"}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Customer?{" "}
            <button
              type="button"
              className="text-button"
              onClick={() => navigate("/login")}
            >
              Customer Login
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

