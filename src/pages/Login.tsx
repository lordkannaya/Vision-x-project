
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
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
      background: "#090416",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "25px",
      color: "white",
      fontFamily: "Arial, sans-serif",
    }}>
      <div style={{
        width: "100%",
        maxWidth: "430px",
        background: "#170d2a",
        border: "1px solid #392456",
        borderRadius: "22px",
        padding: "38px",
        boxShadow: "0 0 60px #7138c833",
      }}>

        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <Sparkles size={42} color="#a78bfa" />

          <h1 style={{ color: "#c4b5fd" }}>VisionX</h1>

          <h2>{isRegister ? "Create Account" : "Welcome Back"}</h2>

          <p style={{ color: "#a8a0bd" }}>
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
          color: "#aaa1bc",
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
              color: "#a78bfa",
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
              color: "#a78bfa",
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
  background: "#0e071c",
  border: "1px solid #392456",
  borderRadius: "10px",
  padding: "0 14px",
  marginBottom: "18px",
  color: "#a78bfa",
};

const inputStyle = {
  width: "100%",
  padding: "15px 0",
  background: "transparent",
  border: "none",
  outline: "none",
  color: "white",
  fontSize: "15px",
};

const submitStyle = {
  width: "100%",
  padding: "15px",
  border: "none",
  borderRadius: "10px",
  background: "linear-gradient(90deg, #6366f1, #9333ea)",
  color: "white",
  fontWeight: "bold",
  fontSize: "16px",
  cursor: "pointer",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "10px",
};

export default Login;
