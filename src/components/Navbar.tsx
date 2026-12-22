
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Search,
  Bell,
  ChevronDown,
  User,
  Settings,
  LogOut,
  LayoutDashboard,
  CheckCheck,
  X,
} from "lucide-react";

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/profile": "My Profile",
  "/analytics": "Analytics",
  "/projects": "My Projects",
  "/image-analyzer": "Image Analyzer",
  "/video-analyzer": "Video Analyzer",
  "/ai-chat": "AI Assistant",
  "/subscription": "My Subscription",
  "/settings": "Settings",
};

const notifications = [
  {
    id: 1,
    title: "Image Analysis Completed",
    description: "Your AI image analysis is ready.",
    time: "2 min ago",
    color: "var(--vx-accent)",
  },
  {
    id: 2,
    title: "New Project Created",
    description: "Your new project was added successfully.",
    time: "15 min ago",
    color: "var(--vx-secondary)",
  },
  {
    id: 3,
    title: "Welcome to VisionX",
    description: "Explore your AI workspace and tools.",
    time: "1 hour ago",
    color: "var(--vx-success)",
  },
];

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [readNotifications, setReadNotifications] = useState<number[]>([]);

  const currentTitle =
    pageTitles[location.pathname] || "VisionX Workspace";

  const unreadCount = notifications.filter(
    (notification) => !readNotifications.includes(notification.id)
  ).length;

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const value = search.trim().toLowerCase();

    if (!value) return;

    const routes = [
      { keywords: ["dashboard", "home"], path: "/dashboard" },
      { keywords: ["profile", "account"], path: "/profile" },
      { keywords: ["analytics", "statistics"], path: "/analytics" },
      { keywords: ["project", "projects"], path: "/projects" },
      { keywords: ["image", "image analyzer"], path: "/image-analyzer" },
      { keywords: ["video", "video analyzer"], path: "/video-analyzer" },
      { keywords: ["chat", "assistant", "ai"], path: "/ai-chat" },
      { keywords: ["subscription", "plan", "premium"], path: "/subscription" },
      { keywords: ["settings", "configuration"], path: "/settings" },
    ];

    const match = routes.find((route) =>
      route.keywords.some(
        (keyword) => keyword.includes(value) || value.includes(keyword)
      )
    );

    if (match) {
      navigate(match.path);
      setSearch("");
    }
  };

  const markAllAsRead = () => {
    setReadNotifications(
      notifications.map((notification) => notification.id)
    );
  };

  const markAsRead = (id: number) => {
    setReadNotifications((previous) =>
      previous.includes(id) ? previous : [...previous, id]
    );
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="visionx-navbar"
    >
      <style>{`
        .visionx-navbar {
          height: 76px;
          min-height: 76px;
          width: 100%;
          padding: 0 30px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          background: var(--vx-surface);
          border-bottom: 1px solid rgba(var(--vx-border-rgb), 0.08);
          color: var(--vx-text);
          position: sticky;
          top: 0;
          z-index: 15;
          box-sizing: border-box;
        }

        .vx-navbar-title {
          font-size: 19px;
          font-weight: 750;
          color: var(--vx-text);
          letter-spacing: -0.4px;
          margin: 0;
        }

        .vx-navbar-subtitle {
          color: var(--vx-subtle);
          font-size: 11px;
          margin-top: 5px;
        }

        .vx-search {
          width: min(330px, 32vw);
          height: 42px;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 0 13px;
          background: var(--vx-surface-raised);
          border: 1px solid rgba(194,151,109,0.16);
          border-radius: 11px;
          transition: 0.25s ease;
        }

        .vx-search:focus-within {
          border-color: var(--vx-brand-fill);
          box-shadow: 0 0 0 3px rgba(185,140,96,0.12);
          background: var(--vx-surface-hover);
        }

        .vx-search input {
          width: 100%;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          color: var(--vx-text);
          font-size: 12px;
        }

        .vx-search input::placeholder {
          color: var(--vx-subtle);
        }

        .vx-navbar-icon-btn {
          width: 41px;
          height: 41px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          background: var(--vx-surface-raised);
          border: 1px solid rgba(194,151,109,0.15);
          border-radius: 11px;
          color: var(--vx-accent-soft);
          cursor: pointer;
          transition: 0.25s ease;
        }

        .vx-navbar-icon-btn:hover {
          color: var(--vx-text);
          background: rgba(185,140,96,0.25);
          border-color: rgba(194,151,109,0.4);
          transform: translateY(-2px);
        }

        .vx-notification-dot {
          position: absolute;
          top: 7px;
          right: 7px;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #c18d78;
        }

        .vx-profile-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 6px 9px;
          border: 1px solid transparent;
          border-radius: 12px;
          background: transparent;
          color: var(--vx-text);
          cursor: pointer;
          transition: 0.25s;
        }

        .vx-profile-btn:hover {
          background: rgba(185,140,96,0.12);
          border-color: rgba(194,151,109,0.2);
        }

        .vx-avatar {
          width: 37px;
          height: 37px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--vx-brand-fill);
          color: var(--vx-text);
          font-size: 14px;
          font-weight: 800;
        }

        .vx-popup {
          position: absolute;
          top: 55px;
          right: 0;
          width: 320px;
          max-width: calc(100vw - 30px);
          background: var(--vx-surface-raised);
          border: 1px solid rgba(194,151,109,0.2);
          border-radius: 15px;
          box-shadow: 0 14px 32px rgba(0,0,0,0.3);
          overflow: hidden;
          z-index: 50;
        }

        .vx-popup-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px;
          border-bottom: 1px solid rgba(194,151,109,0.12);
          gap: 8px;
        }

        .vx-popup-item {
          display: flex;
          align-items: flex-start;
          gap: 11px;
          width: 100%;
          padding: 14px 16px;
          background: transparent;
          border: none;
          border-bottom: 1px solid rgba(194,151,109,0.08);
          text-align: left;
          cursor: pointer;
          color: var(--vx-text);
          transition: 0.2s;
        }

        .vx-popup-item:hover {
          background: rgba(185,140,96,0.12);
        }

        .vx-popup-item:last-child {
          border-bottom: none;
        }

        .vx-profile-menu {
          position: absolute;
          right: 0;
          top: 55px;
          width: 210px;
          padding: 8px;
          border: 1px solid rgba(194,151,109,0.2);
          border-radius: 14px;
          background: var(--vx-surface-raised);
          box-shadow: 0 14px 32px rgba(0,0,0,0.3);
          z-index: 50;
        }

        .vx-profile-menu button {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 11px;
          color: var(--vx-accent-soft);
          background: transparent;
          border: none;
          border-radius: 9px;
          cursor: pointer;
          text-align: left;
          font-size: 12px;
          transition: 0.2s;
        }

        .vx-profile-menu button:hover {
          background: rgba(185,140,96,0.15);
          color: var(--vx-text);
        }

        @media(max-width: 700px) {
          .visionx-navbar {
            padding: 0 15px;
            gap: 10px;
          }

          .vx-search {
            width: 40px;
            padding: 0 11px;
          }

          .vx-search input {
            display: none;
          }

          .vx-profile-info {
            display: none;
          }
        }

        @media(max-width: 420px) {
          .visionx-navbar {
            height: 68px;
            min-height: 68px;
          }

          .vx-navbar-title {
            font-size: 16px;
          }

          .vx-navbar-subtitle {
            display: none;
          }
        }
      `}</style>

      {/* LEFT SECTION */}
      <div style={{ minWidth: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <span className="vx-navbar-title">{currentTitle}</span>
        </div>

        <div className="vx-navbar-subtitle">
          Your VisionX workspace
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 13,
        }}
      >
        {/* SEARCH */}
        <form className="vx-search" onSubmit={handleSearch}>
          <Search size={17} color="var(--vx-accent)" />
          <input
            type="text"
            placeholder="Search pages..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </form>

        {/* NOTIFICATIONS */}
        <div style={{ position: "relative" }}>
          <motion.button
            className="vx-navbar-icon-btn"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfile(false);
            }}
            whileTap={{ scale: 0.92 }}
            aria-label="Notifications"
          >
            <Bell size={18} />
            {unreadCount > 0 && <span className="vx-notification-dot" />}
          </motion.button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div
                className="vx-popup"
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.96 }}
                transition={{ duration: 0.2 }}
              >
                <div className="vx-popup-header">
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 750 }}>
                      Notifications
                    </div>
                    <div style={{ color: "var(--vx-muted)", fontSize: 10, marginTop: 4 }}>
                      {unreadCount} unread notifications
                    </div>
                  </div>

                  <button
                    onClick={markAllAsRead}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 5,
                      border: "none",
                      background: "transparent",
                      color: "var(--vx-accent)",
                      cursor: "pointer",
                      fontSize: 10,
                    }}
                  >
                    <CheckCheck size={13} />
                    Mark all read
                  </button>

                  <button
                    onClick={() => setShowNotifications(false)}
                    style={{
                      border: "none",
                      background: "transparent",
                      color: "var(--vx-muted)",
                      cursor: "pointer",
                    }}
                    aria-label="Close notifications"
                  >
                    <X size={16} />
                  </button>
                </div>

                {notifications.map((notification) => {
                  const isRead = readNotifications.includes(notification.id);

                  return (
                    <button
                      key={notification.id}
                      className="vx-popup-item"
                      onClick={() => markAsRead(notification.id)}
                    >
                      <div
                        style={{
                          width: 9,
                          height: 9,
                          minWidth: 9,
                          marginTop: 5,
                          borderRadius: "50%",
                          background: notification.color,
                          boxShadow: `0 0 9px ${notification.color}`,
                        }}
                      />

                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 12, fontWeight: 700 }}>
                          {notification.title}
                        </div>

                        <div
                          style={{
                            fontSize: 10,
                            color: "var(--vx-muted)",
                            marginTop: 5,
                            lineHeight: 1.5,
                          }}
                        >
                          {notification.description}
                        </div>

                        <div
                          style={{
                            fontSize: 9,
                            color: "var(--vx-subtle)",
                            marginTop: 6,
                          }}
                        >
                          {notification.time}
                        </div>
                      </div>

                      {!isRead && (
                        <span style={{ fontSize: 9, color: "var(--vx-accent)" }}>
                          New
                        </span>
                      )}
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* PROFILE */}
        <div style={{ position: "relative" }}>
          <motion.button
            className="vx-profile-btn"
            onClick={() => {
              setShowProfile(!showProfile);
              setShowNotifications(false);
            }}
            whileTap={{ scale: 0.96 }}
          >
            <div className="vx-avatar">V</div>

            <div className="vx-profile-info" style={{ textAlign: "left" }}>
              <div style={{ fontSize: 12, fontWeight: 750 }}>
                VisionX User
              </div>

              <div style={{ fontSize: 10, color: "var(--vx-muted)", marginTop: 3 }}>
                Premium Member
              </div>
            </div>

            <ChevronDown size={15} color="var(--vx-muted)" />
          </motion.button>

          <AnimatePresence>
            {showProfile && (
              <motion.div
                className="vx-profile-menu"
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.96 }}
                transition={{ duration: 0.2 }}
              >
                <div
                  style={{
                    padding: "10px 11px 13px",
                    borderBottom: "1px solid rgba(194,151,109,0.12)",
                    marginBottom: 6,
                  }}
                >
                  <div style={{ fontSize: 12, fontWeight: 750 }}>
                    VisionX User
                  </div>

                  <div style={{ color: "var(--vx-muted)", fontSize: 10, marginTop: 4 }}>
                    user@visionx.ai
                  </div>
                </div>

                <button
                  onClick={() => {
                    navigate("/profile");
                    setShowProfile(false);
                  }}
                >
                  <User size={15} />
                  My Profile
                </button>

                <button
                  onClick={() => {
                    navigate("/dashboard");
                    setShowProfile(false);
                  }}
                >
                  <LayoutDashboard size={15} />
                  Dashboard
                </button>

                <button
                  onClick={() => {
                    navigate("/settings");
                    setShowProfile(false);
                  }}
                >
                  <Settings size={15} />
                  Settings
                </button>

                <div
                  style={{
                    height: 1,
                    background: "rgba(194,151,109,0.12)",
                    margin: "6px 0",
                  }}
                />

                <button
                  onClick={() => {
                    navigate("/login");
                    setShowProfile(false);
                  }}
                  style={{ color: "var(--vx-danger)" }}
                >
                  <LogOut size={15} />
                  Go to Login
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.header>
  );
}

export default Navbar;
