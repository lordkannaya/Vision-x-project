
import { useState, useEffect } from "react";
import {
  User,
  Bell,
  Lock,
  Moon,
  Sun,
  ShieldCheck,
  Save,
} from "lucide-react";

interface SettingsData {
  notifications: boolean;
  darkMode: boolean;
  twoFactor: boolean;
  email: string;
}

const defaultSettings: SettingsData = {
  notifications: true,
  darkMode: false,
  twoFactor: false,
  email: "user@example.com",
};

function Settings() {
  const [settings, setSettings] = useState<SettingsData>(() => {
    try {
      const saved = localStorage.getItem("visionx-settings");
      return saved
        ? { ...defaultSettings, ...JSON.parse(saved) }
        : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  const [savedSettings, setSavedSettings] =
    useState<SettingsData>(settings);

  const [message, setMessage] = useState("");

  useEffect(() => {
    localStorage.setItem("visionx-settings", JSON.stringify(settings));
  }, [settings]);

  const handleChange = (
    field: keyof SettingsData,
    value: boolean | string
  ) => {
    setSettings((previous) => ({
      ...previous,
      [field]: value,
    }));
    setMessage("");
  };

  const saveSettings = () => {
    localStorage.setItem("visionx-settings", JSON.stringify(settings));
    setSavedSettings({ ...settings });
    setMessage("Settings saved successfully!");
  };

  const cancelChanges = () => {
    setSettings({ ...savedSettings });
    setMessage("Changes cancelled.");
  };

  const darkMode = settings.darkMode;

  return (
    <div style={{
      padding: "30px",
      background: darkMode ? "#111827" : "#f8fafc",
      color: darkMode ? "white" : "#111827",
      minHeight: "100vh",
      transition: "0.3s",
    }}>
      <h1>Settings</h1>

      <p style={{ color: darkMode ? "#cbd5e1" : "#64748b" }}>
        Manage your VisionX account settings
      </p>

      <div style={{
        background: darkMode ? "#1e293b" : "white",
        padding: "25px",
        borderRadius: "16px",
        maxWidth: "650px",
        marginTop: "30px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.06)",
      }}>
        <h2>General Settings</h2>

        <div style={rowStyle}>
          <User color="#2563eb" />

          <div style={{ flex: 1 }}>
            <h4>Account Information</h4>

            <input
              type="email"
              value={settings.email}
              onChange={(e) =>
                handleChange("email", e.target.value)
              }
              style={inputStyle}
            />
          </div>
        </div>

        <div style={rowStyle}>
          <Bell color="#2563eb" />

          <div style={{ flex: 1 }}>
            <h4>Notifications</h4>
            <p style={descriptionStyle}>
              Receive notification updates
            </p>
          </div>

          <input
            type="checkbox"
            checked={settings.notifications}
            onChange={(e) =>
              handleChange("notifications", e.target.checked)
            }
          />
        </div>

        <div style={rowStyle}>
          <Lock color="#2563eb" />

          <div style={{ flex: 1 }}>
            <h4>Privacy & Security</h4>
            <p style={descriptionStyle}>
              Enable two-factor authentication
            </p>
          </div>

          <input
            type="checkbox"
            checked={settings.twoFactor}
            onChange={(e) =>
              handleChange("twoFactor", e.target.checked)
            }
          />
        </div>

        <div style={rowStyle}>
          {darkMode
            ? <Moon color="#2563eb" />
            : <Sun color="#f59e0b" />
          }

          <div style={{ flex: 1 }}>
            <h4>Appearance</h4>
            <p style={descriptionStyle}>
              Enable dark mode
            </p>
          </div>

          <input
            type="checkbox"
            checked={settings.darkMode}
            onChange={(e) =>
              handleChange("darkMode", e.target.checked)
            }
          />
        </div>

        <div style={{
          display: "flex",
          gap: "12px",
          marginTop: "25px",
          flexWrap: "wrap",
        }}>
          <button
            onClick={saveSettings}
            style={buttonStyle}
          >
            <Save size={17} /> Save Settings
          </button>

          <button
            onClick={cancelChanges}
            style={{
              ...buttonStyle,
              background: "#64748b",
            }}
          >
            Cancel
          </button>
        </div>

        {message && (
          <p style={{
            color: message.includes("successfully")
              ? "#16a34a"
              : "#d97706",
            marginTop: "15px",
            fontWeight: "bold",
          }}>
            {message}
          </p>
        )}

        <div style={{
          marginTop: "25px",
          padding: "15px",
          background: darkMode ? "#334155" : "#eff6ff",
          borderRadius: "10px",
        }}>
          <ShieldCheck color="#2563eb" size={22} />

          <p>
            Your VisionX settings are stored locally.
          </p>
        </div>
      </div>
    </div>
  );
}

const rowStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "15px",
  padding: "18px 0",
  borderBottom: "1px solid #e2e8f0",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  maxWidth: "350px",
  padding: "10px",
  border: "1px solid #cbd5e1",
  borderRadius: "8px",
};

const descriptionStyle: React.CSSProperties = {
  color: "#94a3b8",
  fontSize: "13px",
  margin: "5px 0",
};

const buttonStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "12px 20px",
  borderRadius: "8px",
  cursor: "pointer",
};

export default Settings;
