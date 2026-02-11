import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/auth";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ userName: "", password: "" });
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { setToken } = useAuth();
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await loginUser(form);
      const token = data.token || data.accessToken || data.data?.token;
      if (!token) throw new Error("No token returned");

      setToken(token);
      navigate("/shop");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false); 
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Sign In</h2>
        {error && <p style={{ color: "red" }}>{error}</p>}

        <form onSubmit={submit}>
          <input
            placeholder="Username"
            required
            onChange={(e) => setForm({ ...form, userName: e.target.value })}
          />

          <input
            type={show ? "text" : "password"}
            placeholder="Password"
            required
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <button type="button" onClick={() => setShow(!show)}>
            {show ? "Hide" : "Show"} Password
          </button>

          <button type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
