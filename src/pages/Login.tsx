
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Lock,
  User,
  ArrowRight,
} from "lucide-react";

function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password || (isRegister && !name)) {
      alert("Please fill all fields");
      return;
    }

    alert(
      isRegister
        ? "Registration UI demo. Backend authentication is not connected yet."
        : "Login UI demo. Backend authentication is not connected yet."
    );
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "var(--vx-page-bg)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "25px",
      color: "var(--vx-text)",
    }}>
      <div style={{
        width: "100%",
        maxWidth: "430px",
        background: "var(--vx-surface)",
        border: "1px solid var(--vx-surface-hover)",
        borderRadius: "14px",
        padding: "38px",
        boxShadow: "0 18px 46px rgba(0, 0, 0, 0.24)",
      }}>

        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <div
            aria-hidden="true"
            style={{
              width: 38,
              height: 38,
              margin: "0 auto 12px",
              display: "grid",
              placeItems: "center",
              borderRadius: 9,
              background: "var(--vx-brand-fill)",
              color: "var(--vx-text)",
              fontSize: 16,
              fontWeight: 700,
            }}
          >
            V
          </div>

          <h1 style={{ color: "var(--vx-accent-soft)", fontSize: "23px" }}>VisionX</h1>
          <h2>{isRegister ? "Create Account" : "Welcome Back"}</h2>

          <p style={{ color: "var(--vx-muted)" }}>
            {isRegister
              ? "Join VisionX and explore AI tools"
              : "Login to your VisionX workspace"}
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          {isRegister && (
            <div style={fieldStyle}>
              <User size={19} />

              <input
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={inputStyle}
                required
              />
            </div>
          )}

          <div style={fieldStyle}>
            <Mail size={19} />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={inputStyle}
              required
            />
          </div>

          <div style={fieldStyle}>
            <Lock size={19} />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={inputStyle}
              required
            />
          </div>

          <button type="submit" style={submitStyle}>
            {isRegister ? "Create Account" : "Login"}
            <ArrowRight size={18} />
          </button>

        </form>

        <p style={{
          textAlign: "center",
          color: "var(--vx-muted)",
          marginTop: "25px",
        }}>
          {isRegister
            ? "Already have an account?"
            : "Don't have an account?"}

          <button
            type="button"
            onClick={() => setIsRegister(!isRegister)}
            style={{
              background: "none",
              border: "none",
              color: "var(--vx-accent)",
              fontWeight: "bold",
              cursor: "pointer",
              marginLeft: "6px",
            }}
          >
            {isRegister ? "Login" : "Register"}
          </button>
        </p>

        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <Link
            to="/"
            style={{
              color: "var(--vx-accent)",
              textDecoration: "none",
            }}
          >
            Back to Home
          </Link>
        </div>

      </div>
    </div>
  );
}

const fieldStyle = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  background: "var(--vx-surface)",
  border: "1px solid var(--vx-surface-hover)",
  borderRadius: "10px",
  padding: "0 14px",
  marginBottom: "18px",
  color: "var(--vx-accent)",
};

const inputStyle = {
  width: "100%",
  padding: "15px 0",
  background: "transparent",
  border: "none",
  outline: "none",
  color: "var(--vx-text)",
  fontSize: "15px",
};

const submitStyle = {
  width: "100%",
  padding: "15px",
  border: "none",
  borderRadius: "10px",
  background: "var(--vx-brand-button)",
  color: "var(--vx-text)",
  fontWeight: "bold",
  fontSize: "16px",
  cursor: "pointer",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "10px",
};

export default Login;
