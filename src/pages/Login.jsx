import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Login() {
  const { login } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = login(form.email.trim(), form.password);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    navigate(location.state?.from || "/", { replace: true });
  };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <span className="eyebrow">Welcome back</span>
        <h1>Log in to EstateHub</h1>
        <p className="muted">Save properties and manage your inquiries.</p>

        <form onSubmit={handleSubmit} className="stack-form">
          <label>
            Email address
            <input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" required />
          </label>
          <label>
            Password
            <input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="Your password" required />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button className="btn btn-primary btn-block" type="submit">Log in</button>
        </form>

        <div className="demo-box">
          <strong>Demo admin account</strong>
          <p>Email: admin@estatehub.com</p>
          <p>Password: admin123</p>
        </div>

        <p className="auth-switch">New here? <Link to="/register">Create an account</Link></p>
      </div>
    </section>
  );
}
