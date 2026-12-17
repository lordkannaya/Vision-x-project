
import { Link } from "react-router-dom";
import {
  Sparkles,
  ScanSearch,
  Video,
  MessageSquare,
  BarChart3,
  ArrowRight,
  ShieldCheck,
  Zap,
} from "lucide-react";

function Landing() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#090416",
      color: "#ffffff",
      fontFamily: "Arial, sans-serif",
      overflow: "hidden",
    }}>

      {/* Navbar */}
      <nav style={{
        height: "80px",
        padding: "0 7%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid #251b3c",
      }}>
        <h2 style={{ color: "#a78bfa", display: "flex", gap: "10px" }}>
          <Sparkles size={27} /> VisionX
        </h2>

        <div style={{ display: "flex", gap: "25px", alignItems: "center" }}>
          <a href="#features" style={navLink}>Features</a>
          <a href="#about" style={navLink}>About</a>
          <Link to="/dashboard" style={navLink}>Dashboard</Link>
          <Link to="/login" style={buttonStyle}>Get Started</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{
        minHeight: "570px",
        padding: "90px 7%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "50px",
        flexWrap: "wrap",
      }}>
        <div style={{ flex: "1 1 400px", maxWidth: "650px" }}>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "#21143d",
            color: "#c4b5fd",
            padding: "10px 16px",
            borderRadius: "30px",
            marginBottom: "25px",
          }}>
            <Sparkles size={16} />
            Next Generation AI Platform
          </div>

          <h1 style={{
            fontSize: "clamp(42px, 6vw, 70px)",
            lineHeight: 1.12,
            margin: "0 0 25px",
          }}>
            Discover the Power of{" "}
            <span style={{
              background: "linear-gradient(90deg, #818cf8, #c084fc)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
              Artificial Intelligence
            </span>
          </h1>

          <p style={{
            color: "#a8a0bd",
            fontSize: "17px",
            lineHeight: 1.8,
            marginBottom: "35px",
          }}>
            Experience smarter image analysis, video intelligence,
            AI conversations and powerful analytics — all in one platform.
          </p>

          <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
            <Link to="/dashboard" style={buttonStyle}>
              Explore Dashboard <ArrowRight size={18} />
            </Link>

            <a href="#features" style={secondaryButton}>
              Explore Features
            </a>
          </div>

          <div style={{
            display: "flex",
            gap: "25px",
            marginTop: "45px",
            color: "#b9b0ca",
            flexWrap: "wrap",
          }}>
            <span><ShieldCheck size={17} /> Smart AI Tools</span>
            <span><Zap size={17} /> Fast Experience</span>
          </div>
        </div>

        {/* AI Visual */}
        <div style={{
          flex: "1 1 300px",
          maxWidth: "430px",
          minHeight: "350px",
          borderRadius: "30px",
          border: "1px solid #49316f",
          background: "radial-gradient(circle at center, #39206b, #160c2b 65%)",
          boxShadow: "0 0 80px #7138c855",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          gap: "20px",
        }}>
          <div style={{
            width: "130px",
            height: "130px",
            borderRadius: "35px",
            background: "linear-gradient(135deg, #6366f1, #a855f7)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            boxShadow: "0 0 60px #a855f799",
          }}>
            <Sparkles size={75} color="white" />
          </div>

          <h2>Welcome to VisionX</h2>
          <p style={{ color: "#c4b5fd" }}>
            Your Intelligent AI Workspace
          </p>
        </div>
      </section>

      {/* Features */}
      <section id="features" style={{
        padding: "70px 7%",
        background: "#100923",
        textAlign: "center",
      }}>
        <p style={{ color: "#a78bfa" }}>OUR FEATURES</p>
        <h2 style={{ fontSize: "36px" }}>Everything You Need</h2>
        <p style={{ color: "#aaa1bc", marginBottom: "45px" }}>
          Powerful AI tools designed to simplify your workflow.
        </p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "22px",
        }}>
          {[
            { icon: <ScanSearch size={32} />, title: "Image Analysis", desc: "Upload and analyze images with AI." },
            { icon: <Video size={32} />, title: "Video Intelligence", desc: "Explore intelligent video analysis." },
            { icon: <MessageSquare size={32} />, title: "AI Chat", desc: "Interact with your AI assistant." },
            { icon: <BarChart3 size={32} />, title: "Analytics", desc: "Understand your data with reports." },
          ].map((item) => (
            <div key={item.title} style={{
              padding: "30px 22px",
              border: "1px solid #302047",
              borderRadius: "20px",
              background: "#190f2d",
              textAlign: "left",
            }}>
              <div style={{ color: "#a78bfa", marginBottom: "20px" }}>
                {item.icon}
              </div>
              <h3>{item.title}</h3>
              <p style={{ color: "#aaa1bc", lineHeight: 1.7 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" style={{
        padding: "65px 7%",
        textAlign: "center",
      }}>
        <Sparkles size={35} color="#a78bfa" />
        <h2>One Platform. Endless Possibilities.</h2>
        <p style={{
          color: "#aaa1bc",
          maxWidth: "650px",
          margin: "15px auto",
          lineHeight: 1.8,
        }}>
          VisionX brings AI-powered tools together in one modern workspace
          to help you work smarter and explore new possibilities.
        </p>
      </section>

      {/* Footer */}
      <footer style={{
        padding: "25px",
        textAlign: "center",
        borderTop: "1px solid #302047",
        color: "#898099",
      }}>
        © 2026 VisionX. All rights reserved.
      </footer>
    </div>
  );
}

const navLink = {
  color: "#d1c8e0",
  textDecoration: "none",
};

const buttonStyle = {
  display: "inline-flex",
  alignItems: "center",
  gap: "10px",
  padding: "13px 22px",
  borderRadius: "10px",
  background: "linear-gradient(90deg, #6366f1, #9333ea)",
  color: "white",
  textDecoration: "none",
  fontWeight: "bold",
};

const secondaryButton = {
  ...buttonStyle,
  background: "transparent",
  border: "1px solid #8062b8",
};

export default Landing;
