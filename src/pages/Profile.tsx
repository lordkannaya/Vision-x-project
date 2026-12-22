
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type CSSProperties,
  type ReactNode,
} from "react";

import {
  UserCircle,
  Mail,
  Phone,
  MapPin,
  Edit2,
  Save,
  X,
  Camera,
  ShieldCheck,
  User,
  CheckCircle2,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";

interface ProfileData {
  name: string;
  email: string;
  phone: string;
  location: string;
  photo: string;
}

const STORAGE_KEY = "visionx-profile";

const defaultProfile: ProfileData = {
  name: "VisionX User",
  email: "user@example.com",
  phone: "",
  location: "",
  photo: "",
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: "easeOut" as const,
    },
  },
};

function Profile() {
  const [profile, setProfile] = useState<ProfileData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        return { ...defaultProfile, ...JSON.parse(saved) };
      }
    } catch {
      console.error("Unable to load profile");
    }

    return defaultProfile;
  });

  const [originalProfile, setOriginalProfile] =
    useState<ProfileData>(profile);

  const [editMode, setEditMode] = useState(false);
  const [savedMessage, setSavedMessage] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      console.error("Profile storage limit reached");
    }
  }, [profile]);

  const handleChange = (field: keyof ProfileData, value: string) => {
    setProfile((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handlePhotoUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setErrorMessage("");

    if (!file.type.startsWith("image/")) {
      setErrorMessage("Please select a valid image.");
      event.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setErrorMessage("Image size must be less than 10MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result !== "string") return;

      const image = new Image();

      image.onload = () => {
        setProfile((previous) => ({
          ...previous,
          photo: reader.result as string,
        }));
      };

      image.onerror = () => {
        setErrorMessage("Unable to display this image.");
      };

      image.src = reader.result;
    };

    reader.onerror = () => {
      setErrorMessage("Unable to read this image.");
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));

      setOriginalProfile(profile);
      setEditMode(false);
      setSavedMessage(true);
      setErrorMessage("");

      window.setTimeout(() => {
        setSavedMessage(false);
      }, 3000);
    } catch {
      setErrorMessage(
        "Unable to save. Image may be too large for browser storage."
      );
    }
  };

  const handleCancel = () => {
    setProfile(originalProfile);
    setEditMode(false);
    setErrorMessage("");
  };

  const completionFields = [
    profile.name,
    profile.email,
    profile.phone,
    profile.location,
  ];

  const completion = Math.round(
    (completionFields.filter((field) => field.trim()).length / 4) * 100
  );

  const cardStyle: CSSProperties = {
    position: "relative",
    overflow: "hidden",
    padding: "28px",
    borderRadius: "14px",
    background: "var(--vx-surface)",
    border: "1px solid rgba(var(--vx-border-rgb), 0.1)",
    boxShadow: "0 12px 30px rgba(0,0,0,0.2)",
  };

  const inputStyle: CSSProperties = {
    width: "100%",
    padding: "14px 15px",
    borderRadius: "12px",
    border: "1px solid rgba(var(--vx-border-rgb), 0.14)",
    background: "var(--vx-surface)",
    color: "var(--vx-text)",
    outline: "none",
    fontSize: "14px",
    boxSizing: "border-box",
    transition: "all 0.3s ease",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "30px",
        color: "var(--vx-text)",
        position: "relative",
        boxSizing: "border-box",
        background:
          "var(--vx-page-bg)",
      }}
    >
      <div style={{ position: "relative", zIndex: 1 }}>

        {/* Header */}

        <motion.div
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "18px",
            marginBottom: "35px",
          }}
        >
          <div>
            <h1
              style={{
                fontSize: "32px",
                fontWeight: 650,
                margin: 0,
                color: "var(--vx-text)",
              }}
            >
              My Profile
            </h1>

            <p style={{ color: "var(--vx-muted)", marginTop: "9px" }}>
              Manage your personal information and account details.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {!editMode ? (
              <motion.button
                key="edit"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                whileHover={{ scale: 1.06, y: -3 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => {
                  setOriginalProfile(profile);
                  setEditMode(true);
                }}
                style={buttonStyle("var(--vx-brand-fill)")}
              >
                <Edit2 size={17} />
                Edit Profile
              </motion.button>
            ) : (
              <motion.div
                key="actions"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                style={{ display: "flex", gap: "10px" }}
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={handleCancel}
                  style={buttonStyle("var(--vx-border-strong)")}
                >
                  <X size={17} />
                  Cancel
                </motion.button>

                <motion.button
                  whileHover={{
                    scale: 1.06,
                    boxShadow: "0 0 25px rgba(185,140,96,0.6)",
                  }}
                  whileTap={{ scale: 0.94 }}
                  onClick={handleSave}
                  style={buttonStyle("var(--vx-brand-fill)")}
                >
                  <Save size={17} />
                  Save Changes
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Success notification */}

        <AnimatePresence>
          {savedMessage && (
            <motion.div
              initial={{ opacity: 0, y: -25, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 180 }}
              style={{
                padding: "15px 18px",
                marginBottom: "22px",
                borderRadius: "14px",
                background: "rgba(34,197,94,0.12)",
                border: "1px solid rgba(34,197,94,0.3)",
                color: "var(--vx-success)",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <CheckCircle2 size={20} />
              Profile updated successfully!
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error notification */}

        <AnimatePresence>
          {errorMessage && (
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 25 }}
              style={{
                padding: "14px",
                marginBottom: "20px",
                borderRadius: "12px",
                background: "rgba(185,110,98,0.12)",
                color: "var(--vx-danger)",
              }}
            >
              {errorMessage}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cards */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(260px,0.8fr) minmax(300px,1.5fr)",
            gap: "24px",
          }}
        >

          {/* Profile card */}

          <motion.div
            variants={itemVariants}
            whileHover={{
              y: -2,
            }}
            transition={{ duration: 0.2 }}
            style={cardStyle}
          >
            <div style={{ textAlign: "center", position: "relative" }}>

              <div
                style={{
                  width: "154px",
                  height: "154px",
                  margin: "10px auto 22px",
                  borderRadius: "50%",
                  padding: "4px",
                  background: "var(--vx-accent)",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "50%",
                    overflow: "hidden",
                    background: "var(--vx-surface-raised)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <AnimatePresence mode="wait">
                    {profile.photo ? (
                      <motion.img
                        key={profile.photo}
                        src={profile.photo}
                        alt="Profile"
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.7 }}
                        transition={{ duration: 0.35 }}
                        onError={() =>
                          setErrorMessage("Profile image could not be displayed.")
                        }
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    ) : (
                      <motion.div
                        key="default"
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.7 }}
                      >
                        <UserCircle size={100} color="var(--vx-accent)" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Upload button */}

              {editMode && (
                <>
                  <motion.button
                    type="button"
                    whileHover={{
                      scale: 1.18,
                      rotate: 12,
                      boxShadow: "0 0 22px rgba(185,140,96,0.8)",
                    }}
                    whileTap={{ scale: 0.85 }}
                    onClick={() => fileInputRef.current?.click()}
                    style={{
                      position: "absolute",
                      top: "125px",
                      right: "calc(50% - 85px)",
                      width: "43px",
                      height: "43px",
                      borderRadius: "50%",
                      border: "3px solid var(--vx-surface-raised)",
                      background: "var(--vx-brand-fill)",
                      color: "var(--vx-text)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                  >
                    <Camera size={19} />
                  </motion.button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    style={{ display: "none" }}
                  />
                </>
              )}

              <motion.h2
                key={profile.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ fontSize: "24px", margin: "0 0 8px" }}
              >
                {profile.name || "Your Name"}
              </motion.h2>

              <p style={{ color: "var(--vx-muted)", margin: "0 0 18px" }}>
                {profile.email || "your@email.com"}
              </p>

              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "7px",
                  padding: "9px 15px",
                  borderRadius: "30px",
                  background: "rgba(34,197,94,0.12)",
                  border: "1px solid rgba(34,197,94,0.2)",
                  color: "var(--vx-success)",
                  fontSize: "12px",
                }}
              >
                <ShieldCheck size={15} />
                Active Account
              </div>
            </div>

            {/* Completion */}

            <div
              style={{
                marginTop: "32px",
                paddingTop: "23px",
                borderTop: "1px solid rgba(148,163,184,0.15)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "12px",
                }}
              >
                <span style={{ color: "var(--vx-accent-soft)" }}>
                  Profile Completion
                </span>

                <motion.strong
                  key={completion}
                  initial={{ scale: 0.7 }}
                  animate={{ scale: 1 }}
                  style={{ color: "var(--vx-secondary-soft)" }}
                >
                  {completion}%
                </motion.strong>
              </div>

              <div
                style={{
                  height: "10px",
                  borderRadius: "20px",
                  background: "var(--vx-surface-hover)",
                  overflow: "hidden",
                }}
              >
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${completion}%` }}
                  transition={{
                    duration: 1,
                    ease: "easeOut",
                  }}
                  style={{
                    height: "100%",
                    borderRadius: "20px",
                    background: "var(--vx-brand-fill)",
                  }}
                />
              </div>
            </div>

            {editMode && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                  fontSize: "12px",
                  color: "var(--vx-muted)",
                  marginTop: "20px",
                }}
              >
                <Camera size={14} style={{ verticalAlign: "middle" }} />
                {" "} Upload image up to 10MB.
              </motion.p>
            )}
          </motion.div>

          {/* Personal Information */}

          <motion.div
            variants={itemVariants}
            whileHover={{
              y: -2,
            }}
            transition={{ duration: 0.2 }}
            style={cardStyle}
          >
            <motion.h2
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              style={{ margin: "0 0 28px", fontSize: "21px" }}
            >
              Personal Information
            </motion.h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
                gap: "24px",
              }}
            >
              <ProfileField
                label="Full Name"
                icon={<User size={17} />}
                value={profile.name}
                editMode={editMode}
                placeholder="Enter your name"
                onChange={(value) => handleChange("name", value)}
                inputStyle={inputStyle}
              />

              <ProfileField
                label="Email Address"
                icon={<Mail size={17} />}
                value={profile.email}
                editMode={editMode}
                placeholder="Enter your email"
                onChange={(value) => handleChange("email", value)}
                inputStyle={inputStyle}
                type="email"
              />

              <ProfileField
                label="Phone Number"
                icon={<Phone size={17} />}
                value={profile.phone}
                editMode={editMode}
                placeholder="Enter your phone number"
                onChange={(value) => handleChange("phone", value)}
                inputStyle={inputStyle}
              />

              <ProfileField
                label="Location"
                icon={<MapPin size={17} />}
                value={profile.location}
                editMode={editMode}
                placeholder="Enter your location"
                onChange={(value) => handleChange("location", value)}
                inputStyle={inputStyle}
              />
            </div>

            {/* Security */}

            <div
              style={{
                marginTop: "32px",
                padding: "19px",
                borderRadius: "15px",
                background: "rgba(185,140,96,0.10)",
                border: "1px solid rgba(185,140,96,0.2)",
                display: "flex",
                gap: "13px",
                alignItems: "flex-start",
              }}
            >
              <ShieldCheck color="var(--vx-accent)" size={23} />

              <div>
                <strong style={{ fontSize: "14px" }}>
                  Account Security
                </strong>

                <p
                  style={{
                    color: "var(--vx-muted)",
                    fontSize: "12px",
                    margin: "7px 0 0",
                    lineHeight: 1.7,
                  }}
                >
                  Your profile information is currently stored in this
                  browser. Backend synchronization is not connected yet.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

interface ProfileFieldProps {
  label: string;
  icon: ReactNode;
  value: string;
  editMode: boolean;
  placeholder: string;
  onChange: (value: string) => void;
  inputStyle: CSSProperties;
  type?: string;
}

function ProfileField({
  label,
  icon,
  value,
  editMode,
  placeholder,
  onChange,
  inputStyle,
  type = "text",
}: ProfileFieldProps) {
  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -3 }}
    >
      <label
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          color: "var(--vx-accent-soft)",
          fontSize: "13px",
          marginBottom: "10px",
        }}
      >
        {icon}
        {label}
      </label>

      <AnimatePresence mode="wait">
        {editMode ? (
          <motion.input
            key="input"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            type={type}
            value={value}
            placeholder={placeholder}
            onChange={(event) => onChange(event.target.value)}
            whileFocus={{
              borderColor: "var(--vx-brand-fill)",
              boxShadow: "0 0 0 3px rgba(185,140,96,0.15)",
            }}
            style={inputStyle}
          />
        ) : (
          <motion.div
            key="text"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            style={{
              ...inputStyle,
              background: "var(--vx-surface-raised)",
              color: value ? "var(--vx-text)" : "var(--vx-subtle)",
            }}
          >
            {value || "Not provided"}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function buttonStyle(background: string): CSSProperties {
  return {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "9px",
    padding: "13px 19px",
    border: "1px solid rgba(var(--vx-border-rgb), 0.08)",
    borderRadius: "12px",
    background,
    color: "var(--vx-text)",
    fontSize: "13px",
    fontWeight: 650,
    cursor: "pointer",
    boxShadow: "0 5px 20px rgba(0,0,0,0.15)",
  };
}

export default Profile;
