
import { useState, useEffect } from "react";
import {
  UserCircle,
  Mail,
  Phone,
  MapPin,
  Edit2,
  Save,
  X,
} from "lucide-react";

interface ProfileData {
  name: string;
  email: string;
  phone: string;
  location: string;
}

const defaultProfile: ProfileData = {
  name: "VisionX User",
  email: "user@example.com",
  phone: "+91 9876543210",
  location: "India",
};

function Profile() {
  const [profile, setProfile] = useState<ProfileData>(() => {
    try {
      const saved = localStorage.getItem("visionx-profile");
      return saved
        ? { ...defaultProfile, ...JSON.parse(saved) }
        : defaultProfile;
    } catch {
      return defaultProfile;
    }
  });

  const [backupProfile, setBackupProfile] =
    useState<ProfileData>(profile);

  const [editing, setEditing] = useState(false);

  useEffect(() => {
    localStorage.setItem("visionx-profile", JSON.stringify(profile));
  }, [profile]);

  const startEditing = () => {
    setBackupProfile({ ...profile });
    setEditing(true);
  };

  const handleChange = (
    field: keyof ProfileData,
    value: string
  ) => {
    setProfile((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const saveProfile = () => {
    localStorage.setItem("visionx-profile", JSON.stringify(profile));
    setBackupProfile({ ...profile });
    setEditing(false);
    alert("Profile saved successfully!");
  };

  const cancelEdit = () => {
    setProfile({ ...backupProfile });
    setEditing(false);
  };

  return (
    <div style={{
      padding: "35px",
      background: "#f8fafc",
      minHeight: "100vh",
    }}>
      <h1 style={{ color: "#111827" }}>My Profile</h1>

      <p style={{ color: "#64748b" }}>
        Manage your personal information
      </p>

      <div style={{
        background: "white",
        padding: "35px",
        borderRadius: "16px",
        maxWidth: "700px",
        marginTop: "30px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.06)",
      }}>

        <div style={{
          textAlign: "center",
          marginBottom: "35px",
        }}>
          <UserCircle size={90} color="#2563eb" />

          <h2 style={{ color: "#111827" }}>
            {profile.name}
          </h2>

          <p style={{ color: "#64748b" }}>
            VisionX Member
          </p>
        </div>

        <div style={{ display: "grid", gap: "22px" }}>

          <div>
            <p style={labelStyle}>
              <UserCircle size={17} /> Full Name
            </p>

            {editing ? (
              <input
                value={profile.name}
                onChange={(e) =>
                  handleChange("name", e.target.value)
                }
                style={inputStyle}
              />
            ) : (
              <h3>{profile.name}</h3>
            )}
          </div>

          <div>
            <p style={labelStyle}>
              <Mail size={17} /> Email Address
            </p>

            {editing ? (
              <input
                value={profile.email}
                onChange={(e) =>
                  handleChange("email", e.target.value)
                }
                style={inputStyle}
              />
            ) : (
              <h3>{profile.email}</h3>
            )}
          </div>

          <div>
            <p style={labelStyle}>
              <Phone size={17} /> Phone Number
            </p>

            {editing ? (
              <input
                value={profile.phone}
                onChange={(e) =>
                  handleChange("phone", e.target.value)
                }
                style={inputStyle}
              />
            ) : (
              <h3>{profile.phone}</h3>
            )}
          </div>

          <div>
            <p style={labelStyle}>
              <MapPin size={17} /> Location
            </p>

            {editing ? (
              <input
                value={profile.location}
                onChange={(e) =>
                  handleChange("location", e.target.value)
                }
                style={inputStyle}
              />
            ) : (
              <h3>{profile.location}</h3>
            )}
          </div>

        </div>

        <div style={{
          display: "flex",
          gap: "12px",
          marginTop: "30px",
          flexWrap: "wrap",
        }}>

          {editing ? (
            <>
              <button
                type="button"
                onClick={saveProfile}
                style={buttonStyle}
              >
                <Save size={17} /> Save Changes
              </button>

              <button
                type="button"
                onClick={cancelEdit}
                style={{
                  ...buttonStyle,
                  background: "#64748b",
                }}
              >
                <X size={17} /> Cancel
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={startEditing}
              style={buttonStyle}
            >
              <Edit2 size={17} /> Edit Profile
            </button>
          )}

        </div>
      </div>
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  color: "#64748b",
  display: "flex",
  alignItems: "center",
  gap: "7px",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "12px",
  border: "1px solid #cbd5e1",
  borderRadius: "8px",
  boxSizing: "border-box",
  fontSize: "15px",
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

export default Profile;
