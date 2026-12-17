
import { useState } from "react";
import {
  Search,
  Bell,
  UserCircle,
  ChevronDown,
  Sparkles,
  Settings,
  LogOut,
  Check,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const [search, setSearch] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const pageTitles: Record<string, string> = {
    "/": "Dashboard",
    "/profile": "My Profile",
    "/analytics": "Analytics",
    "/projects": "My Projects",
    "/subscription": "My Subscription",
    "/settings": "Settings",
  };

  const title = pageTitles[location.pathname] || "VisionX";

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const query = search.trim().toLowerCase();

    if (query.includes("dashboard")) navigate("/");
    else if (query.includes("profile")) navigate("/profile");
    else if (query.includes("analytics")) navigate("/analytics");
    else if (query.includes("project")) navigate("/projects");
    else if (query.includes("subscription")) navigate("/subscription");
    else if (query.includes("setting")) navigate("/settings");
    else {
      alert("Page not found!");
    }

    setSearch("");
  };

  const iconButtonStyle: React.CSSProperties = {
    position: "relative",
    border: "1px solid #43275d",
    background: "#26123e",
    color: "#c4b5fd",
    width: "40px",
    height: "40px",
    borderRadius: "11px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
  };

  return (
    <header
      style={{
        minHeight: "78px",
        background: "#180b2c",
        borderBottom: "1px solid #43275d",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 28px",
        boxSizing: "border-box",
        flexWrap: "wrap",
        gap: "15px",
        position: "relative",
        zIndex: 10,
      }}
    >
      {/* PAGE TITLE */}
      <div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <Sparkles size={16} color="#a78bfa" />

          <span
            style={{
              color: "#a78bfa",
              fontSize: "10px",
              letterSpacing: "2px",
              fontWeight: "bold",
            }}
          >
            VISIONX WORKSPACE
          </span>
        </div>

        <h2
          style={{
            color: "white",
            margin: "5px 0 0",
            fontSize: "20px",
          }}
        >
          {title}
        </h2>
      </div>

      {/* RIGHT ACTIONS */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "15px",
          flexWrap: "wrap",
        }}
      >
        {/* SEARCH */}
        <form
          onSubmit={handleSearch}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            background: "#26123e",
            border: "1px solid #51366c",
            padding: "10px 14px",
            borderRadius: "11px",
            width: "220px",
          }}
        >
          <Search size={17} color="#a78bfa" />

          <input
            type="text"
            placeholder="Search pages..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              border: "none",
              outline: "none",
              background: "transparent",
              color: "white",
              width: "100%",
              fontSize: "12px",
            }}
          />
        </form>

        {/* NOTIFICATIONS */}
        <div style={{ position: "relative" }}>
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfile(false);
            }}
            style={iconButtonStyle}
          >
            <Bell size={19} />

            <span
              style={{
                position: "absolute",
                top: "-5px",
                right: "-5px",
                width: "16px",
                height: "16px",
                background: "#ec4899",
                color: "white",
                borderRadius: "50%",
                fontSize: "9px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              3
            </span>
          </button>

          {showNotifications && (
            <div style={popupStyle}>
              <h4 style={{ color: "white", marginTop: 0 }}>
                Notifications
              </h4>

              <p style={popupTextStyle}>
                <Check size={14} color="#34d399" /> Welcome to VisionX!
              </p>

              <p style={popupTextStyle}>
                <Sparkles size={14} color="#a78bfa" /> Your dashboard is ready.
              </p>

              <p style={popupTextStyle}>
                <Bell size={14} color="#38bdf8" /> You have 3 new updates.
              </p>
            </div>
          )}
        </div>

        {/* PROFILE */}
        <div style={{ position: "relative" }}>
          <button
            onClick={() => {
              setShowProfile(!showProfile);
              setShowNotifications(false);
            }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "9px",
              border: "1px solid #43275d",
              background: "#26123e",
              padding: "7px 11px",
              borderRadius: "11px",
              cursor: "pointer",
            }}
          >
            <UserCircle size={29} color="#a78bfa" />

            <div style={{ textAlign: "left" }}>
              <p
                style={{
                  margin: 0,
                  color: "white",
                  fontWeight: "bold",
                  fontSize: "12px",
                }}
              >
                Admin
              </p>

              <p
                style={{
                  margin: "3px 0 0",
                  color: "#a69ab9",
                  fontSize: "10px",
                }}
              >
                Administrator
              </p>
            </div>

            <ChevronDown size={15} color="#a78bfa" />
          </button>

          {showProfile && (
            <div style={popupStyle}>
              <p
                onClick={() => {
                  navigate("/profile");
                  setShowProfile(false);
                }}
                style={popupTextStyle}
              >
                <UserCircle size={15} /> My Profile
              </p>

              <p
                onClick={() => {
                  navigate("/settings");
                  setShowProfile(false);
                }}
                style={popupTextStyle}
              >
                <Settings size={15} /> Settings
              </p>

              <p
                onClick={() => {
                  setShowProfile(false);
                  navigate("/");
                }}
                style={popupTextStyle}
              >
                <LogOut size={15} /> Back to Dashboard
              </p>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

const popupStyle: React.CSSProperties = {
  position: "absolute",
  top: "50px",
  right: 0,
  width: "220px",
  background: "#26123e",
  border: "1px solid #65408a",
  padding: "15px",
  borderRadius: "12px",
  boxShadow: "0 8px 30px #00000066",
  zIndex: 100,
  color: "#e9d5ff",
  fontSize: "12px",
};

const popupTextStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "9px",
  cursor: "pointer",
  color: "#d8c8e9",
  padding: "8px 4px",
  margin: 0,
};

export default Navbar;
