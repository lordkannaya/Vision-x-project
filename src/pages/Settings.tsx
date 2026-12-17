
import { useState, type CSSProperties, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Bell,
  Lock,
  Moon,
  Sun,
  ShieldCheck,
  Save,
  X,
  Settings as SettingsIcon,
  Mail,
  CheckCircle,
  Palette,
  Sparkles,
  Shield,
  Monitor,
  Zap,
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

function getSavedSettings(): SettingsData {
  try {
    const saved = localStorage.getItem("visionx-settings");

    return saved
      ? { ...defaultSettings, ...JSON.parse(saved) }
      : defaultSettings;
  } catch {
    return defaultSettings;
  }
}

function Settings() {
  const [settings, setSettings] = useState<SettingsData>(
    getSavedSettings
  );

  const [savedSettings, setSavedSettings] =
    useState<SettingsData>(getSavedSettings);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<
    "success" | "error" | "info"
  >("success");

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
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.email)) {
      setMessageType("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    try {
      localStorage.setItem(
        "visionx-settings",
        JSON.stringify(settings)
      );

      setSavedSettings({ ...settings });
      setMessageType("success");
      setMessage("Settings saved successfully!");
    } catch {
      setMessageType("error");
      setMessage("Unable to save settings. Please try again.");
    }
  };

  const cancelChanges = () => {
    setSettings({ ...savedSettings });
    setMessageType("info");
    setMessage("Your unsaved changes have been cancelled.");
  };

  const isDark = settings.darkMode;

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div style={styles.page}>
      {/* BACKGROUND GLOW */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 7, repeat: Infinity }}
        style={styles.glowOne}
      />

      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 9, repeat: Infinity }}
        style={styles.glowTwo}
      />

      <div style={styles.container}>

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={styles.header}
        >
          <div>
            <p style={styles.breadcrumb}>
              VISIONX / PREFERENCES
            </p>

            <h1 style={styles.heading}>
              <SettingsIcon size={29} color="#a78bfa" />
              Settings
              <Sparkles size={22} color="#22d3ee" />
            </h1>

            <p style={styles.subtitle}>
              Manage your account, security and personal preferences.
            </p>
          </div>

          <motion.div
            whileHover={{ scale: 1.05, rotate: 2 }}
            style={styles.headerBadge}
          >
            <ShieldCheck size={17} color="#34d399" />
            Account Protected
          </motion.div>
        </motion.div>

        {/* SUMMARY CARDS */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: { staggerChildren: 0.12 },
            },
          }}
          style={styles.summaryGrid}
        >
          <SummaryCard
            icon={<Bell size={23} />}
            title="Notifications"
            value={settings.notifications ? "Enabled" : "Disabled"}
            color="#22d3ee"
            variants={cardVariants}
          />

          <SummaryCard
            icon={<ShieldCheck size={23} />}
            title="Security"
            value={settings.twoFactor ? "2FA Enabled" : "Standard"}
            color="#34d399"
            variants={cardVariants}
          />

          <SummaryCard
            icon={<Palette size={23} />}
            title="Appearance"
            value={isDark ? "Dark Mode" : "Light Mode"}
            color="#a78bfa"
            variants={cardVariants}
          />
        </motion.div>

        {/* MAIN SETTINGS CARD */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={styles.mainCard}
        >
          <div style={styles.sectionHeader}>
            <div style={styles.sectionIcon}>
              <SettingsIcon size={22} color="#a78bfa" />
            </div>

            <div>
              <h2 style={styles.sectionTitle}>
                General Settings
              </h2>
              <p style={styles.description}>
                Customize your VisionX experience.
              </p>
            </div>
          </div>

          {/* ACCOUNT INFORMATION */}
          <SettingRow
            icon={<User size={21} />}
            iconColor="#60a5fa"
            title="Account Information"
            description="Manage your registered email address."
          >
            <div style={styles.emailWrapper}>
              <Mail size={17} color="#a78bfa" />

              <input
                type="email"
                value={settings.email}
                onChange={(e) =>
                  handleChange("email", e.target.value)
                }
                style={styles.input}
                placeholder="Enter your email"
              />
            </div>
          </SettingRow>

          {/* NOTIFICATIONS */}
          <SettingRow
            icon={<Bell size={21} />}
            iconColor="#22d3ee"
            title="Notifications"
            description="Receive updates about your projects and activities."
          >
            <Toggle
              checked={settings.notifications}
              onChange={(value) =>
                handleChange("notifications", value)
              }
              label="Notifications"
            />
          </SettingRow>

          {/* SECURITY */}
          <SettingRow
            icon={<Lock size={21} />}
            iconColor="#34d399"
            title="Two-Factor Authentication"
            description="Add an extra layer of account protection."
          >
            <Toggle
              checked={settings.twoFactor}
              onChange={(value) =>
                handleChange("twoFactor", value)
              }
              label="Two-factor authentication"
            />
          </SettingRow>

          {/* APPEARANCE */}
          <SettingRow
            icon={isDark ? <Moon size={21} /> : <Sun size={21} />}
            iconColor="#c084fc"
            title="Appearance"
            description="Choose your preferred display preference."
          >
            <Toggle
              checked={settings.darkMode}
              onChange={(value) =>
                handleChange("darkMode", value)
              }
              label="Dark mode preference"
            />
          </SettingRow>

          {/* ACTION BUTTONS */}
          <div style={styles.buttonGroup}>
            <motion.button
              whileHover={{
                scale: 1.04,
                boxShadow: "0 8px 25px rgba(124,58,237,0.4)",
              }}
              whileTap={{ scale: 0.95 }}
              onClick={saveSettings}
              style={styles.saveButton}
            >
              <Save size={17} />
              Save Changes
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              onClick={cancelChanges}
              style={styles.cancelButton}
            >
              <X size={17} />
              Cancel
            </motion.button>
          </div>

          {/* STATUS MESSAGE */}
          <AnimatePresence mode="wait">
            {message && (
              <motion.div
                key={message}
                initial={{ opacity: 0, y: 12, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10 }}
                style={{
                  ...styles.message,
                  background:
                    messageType === "success"
                      ? "rgba(16,185,129,0.12)"
                      : messageType === "error"
                        ? "rgba(239,68,68,0.12)"
                        : "rgba(59,130,246,0.12)",
                  color:
                    messageType === "success"
                      ? "#6ee7b7"
                      : messageType === "error"
                        ? "#fca5a5"
                        : "#93c5fd",
                  borderColor:
                    messageType === "success"
                      ? "rgba(52,211,153,0.3)"
                      : messageType === "error"
                        ? "rgba(239,68,68,0.3)"
                        : "rgba(59,130,246,0.3)",
                }}
              >
                <CheckCircle size={18} />
                {message}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* SECURITY INFORMATION */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          whileHover={{ borderColor: "#22d3ee" }}
          style={styles.securityCard}
        >
          <div style={styles.securityIcon}>
            <Shield size={25} color="#22d3ee" />
          </div>

          <div style={{ flex: 1 }}>
            <h3 style={styles.securityTitle}>
              Your Settings Are Protected
            </h3>

            <p style={styles.securityDescription}>
              Your preferences are stored locally in your browser.
              Backend security, email verification and actual
              two-factor authentication are not connected yet.
            </p>
          </div>

          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <ShieldCheck size={28} color="#34d399" />
          </motion.div>
        </motion.div>

        {/* PREFERENCE INFORMATION */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={styles.infoGrid}
        >
          <InfoCard
            icon={<Monitor size={19} />}
            title="Display"
            value={isDark ? "Dark preference" : "Light preference"}
          />

          <InfoCard
            icon={<Zap size={19} />}
            title="Experience"
            value="Personalized"
          />

          <InfoCard
            icon={<ShieldCheck size={19} />}
            title="Storage"
            value="Browser LocalStorage"
          />
        </motion.div>

        {/* FOOTER */}
        <p style={styles.footer}>
          VISIONX © 2026 · SETTINGS MANAGEMENT
        </p>
      </div>
    </div>
  );
}

/* SUMMARY CARD */
interface SummaryCardProps {
  icon: ReactNode;
  title: string;
  value: string;
  color: string;
  variants: {
    hidden: { opacity: number; y: number };
    visible: {
      opacity: number;
      y: number;
      transition: { duration: number };
    };
  };
}

function SummaryCard({
  icon,
  title,
  value,
  color,
  variants,
}: SummaryCardProps) {
  return (
    <motion.div
      variants={variants}
      whileHover={{
        y: -7,
        borderColor: color,
        boxShadow: `0 12px 35px ${color}20`,
      }}
      style={styles.summaryCard}
    >
      <div style={{ ...styles.summaryIcon, color }}>
        {icon}
      </div>

      <p style={styles.summaryTitle}>{title}</p>

      <h3 style={styles.summaryValue}>{value}</h3>
    </motion.div>
  );
}

/* SETTING ROW */
interface SettingRowProps {
  icon: ReactNode;
  iconColor: string;
  title: string;
  description: string;
  children: ReactNode;
}

function SettingRow({
  icon,
  iconColor,
  title,
  description,
  children,
}: SettingRowProps) {
  return (
    <motion.div
      whileHover={{ backgroundColor: "rgba(139,92,246,0.06)" }}
      style={styles.settingRow}
    >
      <div
        style={{
          ...styles.settingIcon,
          background: `${iconColor}18`,
          color: iconColor,
        }}
      >
        {icon}
      </div>

      <div style={styles.settingContent}>
        <h4 style={styles.settingTitle}>{title}</h4>
        <p style={styles.settingDescription}>{description}</p>

        <div style={styles.mobileControl}>
          {children}
        </div>
      </div>

      <div style={styles.desktopControl}>
        {children}
      </div>
    </motion.div>
  );
}

/* ANIMATED TOGGLE */
interface ToggleProps {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
}

function Toggle({ checked, onChange, label }: ToggleProps) {
  return (
    <motion.button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      whileTap={{ scale: 0.92 }}
      onClick={() => onChange(!checked)}
      style={{
        ...styles.toggle,
        background: checked
          ? "linear-gradient(100deg,#7c3aed,#2563eb)"
          : "#40334f",
        boxShadow: checked
          ? "0 0 18px rgba(124,58,237,0.3)"
          : "none",
      }}
    >
      <motion.span
        animate={{ x: checked ? 22 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        style={styles.toggleCircle}
      />
    </motion.button>
  );
}

/* INFO CARD */
interface InfoCardProps {
  icon: ReactNode;
  title: string;
  value: string;
}

function InfoCard({ icon, title, value }: InfoCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      style={styles.infoCard}
    >
      <div style={styles.infoIcon}>{icon}</div>
      <div>
        <p style={styles.infoTitle}>{title}</p>
        <h4 style={styles.infoValue}>{value}</h4>
      </div>
    </motion.div>
  );
}

/* STYLES */
const styles: Record<string, CSSProperties> = {
  page: {
    minHeight: "100vh",
    padding: "30px",
    background: "#0b0618",
    color: "#f8fafc",
    boxSizing: "border-box",
    position: "relative",
    overflow: "hidden",
    fontFamily: "Inter, sans-serif",
  },
  container: {
    maxWidth: "1150px",
    margin: "0 auto",
    position: "relative",
    zIndex: 1,
  },
  glowOne: {
    position: "absolute",
    width: "350px",
    height: "350px",
    top: "-140px",
    right: "5%",
    borderRadius: "50%",
    background: "rgba(124,58,237,0.15)",
    filter: "blur(100px)",
    pointerEvents: "none",
  },
  glowTwo: {
    position: "absolute",
    width: "300px",
    height: "300px",
    top: "55%",
    left: "-150px",
    borderRadius: "50%",
    background: "rgba(34,211,238,0.08)",
    filter: "blur(100px)",
    pointerEvents: "none",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "20px",
    marginBottom: "30px",
  },
  breadcrumb: {
    color: "#a78bfa",
    fontSize: "11px",
    letterSpacing: "2px",
    fontWeight: 700,
  },
  heading: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    fontSize: "30px",
    margin: "8px 0",
  },
  subtitle: {
    color: "#a69ab9",
    fontSize: "13px",
  },
  headerBadge: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "11px 16px",
    borderRadius: "30px",
    border: "1px solid rgba(52,211,153,0.25)",
    background: "rgba(52,211,153,0.08)",
    fontSize: "12px",
  },
  summaryGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))",
    gap: "17px",
    marginBottom: "25px",
  },
  summaryCard: {
    background: "linear-gradient(145deg,#201333,#160e26)",
    border: "1px solid rgba(139,92,246,0.2)",
    borderRadius: "16px",
    padding: "21px",
  },
  summaryIcon: {
    marginBottom: "13px",
  },
  summaryTitle: {
    color: "#a69ab9",
    fontSize: "11px",
    margin: "0 0 8px",
  },
  summaryValue: {
    fontSize: "19px",
    margin: 0,
  },
  mainCard: {
    background: "linear-gradient(145deg,#201333,#160e26)",
    border: "1px solid rgba(139,92,246,0.25)",
    borderRadius: "19px",
    padding: "27px",
    marginTop: "20px",
    boxShadow: "0 15px 45px rgba(0,0,0,0.15)",
  },
  sectionHeader: {
    display: "flex",
    alignItems: "center",
    gap: "13px",
    marginBottom: "20px",
  },
  sectionIcon: {
    width: "45px",
    height: "45px",
    borderRadius: "13px",
    background: "rgba(167,139,250,0.13)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  sectionTitle: {
    fontSize: "19px",
    margin: "0 0 5px",
  },
  description: {
    color: "#a69ab9",
    fontSize: "12px",
    margin: 0,
  },
  settingRow: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    padding: "21px 10px",
    borderBottom: "1px solid rgba(139,92,246,0.16)",
    borderRadius: "10px",
    transition: "background 0.3s",
  },
  settingIcon: {
    width: "45px",
    height: "45px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  settingContent: {
    flex: 1,
    minWidth: 0,
  },
  settingTitle: {
    color: "#f1eaff",
    fontSize: "14px",
    margin: "0 0 6px",
  },
  settingDescription: {
    color: "#a69ab9",
    fontSize: "11px",
    margin: 0,
    lineHeight: 1.5,
  },
  desktopControl: {
    display: "flex",
    alignItems: "center",
    flexShrink: 0,
  },
  mobileControl: {
    display: "none",
  },
  emailWrapper: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginTop: "12px",
  },
  input: {
    width: "100%",
    maxWidth: "330px",
    padding: "11px 13px",
    border: "1px solid #65408a",
    borderRadius: "9px",
    background: "#10051f",
    color: "white",
    outline: "none",
    boxSizing: "border-box",
    fontSize: "12px",
  },
  toggle: {
    width: "48px",
    height: "26px",
    border: "none",
    borderRadius: "30px",
    padding: "3px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
  },
  toggleCircle: {
    display: "block",
    width: "20px",
    height: "20px",
    background: "#fff",
    borderRadius: "50%",
    boxShadow: "0 2px 5px rgba(0,0,0,0.25)",
  },
  buttonGroup: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
    marginTop: "27px",
  },
  saveButton: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "9px",
    padding: "13px 22px",
    border: "none",
    borderRadius: "10px",
    background: "linear-gradient(100deg,#7138d4,#2563eb)",
    color: "#fff",
    cursor: "pointer",
    fontWeight: 700,
    fontSize: "12px",
  },
  cancelButton: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "9px",
    padding: "13px 22px",
    border: "1px solid #65408a",
    borderRadius: "10px",
    background: "#39234e",
    color: "#fff",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "12px",
  },
  message: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "13px",
    borderRadius: "10px",
    border: "1px solid",
    marginTop: "18px",
    fontSize: "12px",
  },
  securityCard: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    padding: "21px",
    marginTop: "22px",
    borderRadius: "16px",
    background: "rgba(8,145,178,0.08)",
    border: "1px solid rgba(34,211,238,0.2)",
    transition: "border-color 0.3s",
  },
  securityIcon: {
    width: "48px",
    height: "48px",
    borderRadius: "13px",
    background: "rgba(34,211,238,0.1)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  securityTitle: {
    color: "#67e8f9",
    fontSize: "14px",
    margin: "0 0 7px",
  },
  securityDescription: {
    color: "#a5cbd2",
    fontSize: "11px",
    lineHeight: 1.7,
    margin: 0,
  },
  infoGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))",
    gap: "15px",
    marginTop: "22px",
  },
  infoCard: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "17px",
    borderRadius: "13px",
    background: "rgba(32,19,51,0.8)",
    border: "1px solid rgba(139,92,246,0.17)",
  },
  infoIcon: {
    width: "37px",
    height: "37px",
    borderRadius: "10px",
    background: "rgba(167,139,250,0.12)",
    color: "#a78bfa",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  infoTitle: {
    color: "#a69ab9",
    fontSize: "10px",
    margin: "0 0 5px",
  },
  infoValue: {
    color: "#f1eaff",
    fontSize: "12px",
    margin: 0,
  },
  footer: {
    color: "#75658d",
    textAlign: "center",
    fontSize: "10px",
    marginTop: "32px",
    letterSpacing: "1px",
  },
};

export default Settings;
