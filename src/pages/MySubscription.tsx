
import { useState } from "react";
import { Check, Crown, Zap, Calendar, ShieldCheck } from "lucide-react";

function MySubscription() {
  const [billing, setBilling] = useState("Monthly");
  const [plan, setPlan] = useState("Premium");

  const price = billing === "Monthly" ? 19 : 190;

  return (
    <div style={{
      padding: "30px",
      background: "#f8fafc",
      minHeight: "100vh",
    }}>
      <h1>My Subscription</h1>
      <p style={{ color: "#64748b" }}>
        Manage your VisionX subscription plan
      </p>

      <div style={{
        background: "white",
        padding: "25px",
        borderRadius: "16px",
        marginTop: "25px",
        maxWidth: "700px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
      }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
        }}>
          <div>
            <Crown size={40} color="#f59e0b" />
            <h2>{plan} Plan</h2>
            <p style={{ color: "#16a34a" }}>
              <ShieldCheck size={17} /> Active Subscription
            </p>
          </div>

          <div style={{
            background: "#dcfce7",
            color: "#16a34a",
            padding: "10px 15px",
            borderRadius: "20px",
            fontSize: "13px",
          }}>
            Active
          </div>
        </div>

        <div style={{
          marginTop: "20px",
          padding: "20px",
          background: "#eff6ff",
          borderRadius: "12px",
        }}>
          <p style={{ color: "#64748b" }}>Your Subscription Price</p>

          <h1 style={{
            color: "#2563eb",
            fontSize: "38px",
            margin: "5px 0",
          }}>
            ${price}
            <span style={{
              fontSize: "16px",
              color: "#64748b",
              fontWeight: "normal",
            }}>
              / {billing === "Monthly" ? "month" : "year"}
            </span>
          </h1>

          <p style={{ color: "#64748b", fontSize: "13px" }}>
            <Calendar size={15} /> Billing: {billing}
          </p>
        </div>

        <h3 style={{ marginTop: "25px" }}>Plan Features</h3>

        {[
          "Unlimited Projects",
          "Advanced Analytics",
          "Priority Support",
          "Premium Features",
          "Secure Cloud Storage",
        ].map((feature) => (
          <p key={feature} style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            color: "#475569",
          }}>
            <Check size={18} color="#16a34a" />
            {feature}
          </p>
        ))}

        <h3 style={{ marginTop: "25px" }}>Billing Period</h3>

        <div style={{
          display: "flex",
          gap: "12px",
          marginTop: "15px",
        }}>
          {["Monthly", "Yearly"].map((option) => (
            <button
              key={option}
              onClick={() => setBilling(option)}
              style={{
                padding: "12px 22px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                background: billing === option ? "#2563eb" : "#e2e8f0",
                color: billing === option ? "white" : "#334155",
              }}
            >
              {option}
            </button>
          ))}
        </div>

        <button
          onClick={() => setPlan(plan === "Premium" ? "Basic" : "Premium")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "13px 25px",
            borderRadius: "8px",
            marginTop: "25px",
            cursor: "pointer",
          }}
        >
          <Zap size={18} />
          Switch to {plan === "Premium" ? "Basic" : "Premium"}
        </button>
      </div>
    </div>
  );
}

export default MySubscription;
