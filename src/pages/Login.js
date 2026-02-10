import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/auth";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({
    userName: "",
    password: "",
  });

  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  const { login } = useAuth(); 
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError("");

    try {
      const data = await loginUser(form); 
      
      if (!data.token) throw new Error("No token returned");

    
      login(data.user, data.token);

      navigate("/shop");
    } catch (err) {
      setError(err.message || "Login failed");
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
            value={form.userName}
            onChange={(e) => setForm({ ...form, userName: e.target.value })}
          />

          <div className="password-field">
            <input
              type={show ? "text" : "password"}
              placeholder="Password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <button
              type="button"
              className="show-password-btn"
              onClick={() => setShow(!show)}
            >
              {show ? "Hide" : "Show"}
            </button>
          </div>

          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}
