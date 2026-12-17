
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
  Sparkles,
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
    color: "#a78bfa",
  },
  {
    id: 2,
    title: "New Project Created",
    description: "Your new project was added successfully.",
    time: "15 min ago",
    color: "#38bdf8",
  },
  {
    id: 3,
    title: "Welcome to VisionX",
    description: "Explore your AI workspace and tools.",
    time: "1 hour ago",
    color: "#34d399",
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
          background: rgba(19, 11, 32, 0.92);
          border-bottom: 1px solid rgba(167,139,250,0.13);
          backdrop-filter: blur(18px);
          color: #f8fafc;
          position: sticky;
          top: 0;
          z-index: 15;
          box-sizing: border-box;
        }

        .vx-navbar-title {
          font-size: 19px;
          font-weight: 750;
          color: #f8fafc;
          letter-spacing: -0.4px;
          margin: 0;
        }

        .vx-navbar-subtitle {
          color: #827696;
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
          background: rgba(39,27,59,0.7);
          border: 1px solid rgba(167,139,250,0.16);
          border-radius: 11px;
          transition: 0.25s ease;
        }

        .vx-search:focus-within {
          border-color: #8b5cf6;
          box-shadow: 0 0 0 3px rgba(139,92,246,0.12);
          background: rgba(45,31,69,0.9);
        }

        .vx-search input {
          width: 100%;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          color: #fff;
          font-size: 12px;
        }

        .vx-search input::placeholder {
          color: #817693;
        }

        .vx-navbar-icon-btn {
          width: 41px;
          height: 41px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          background: rgba(39,27,59,0.7);
          border: 1px solid rgba(167,139,250,0.15);
          border-radius: 11px;
          color: #c4b5fd;
          cursor: pointer;
          transition: 0.25s ease;
        }

        .vx-navbar-icon-btn:hover {
          color: white;
          background: rgba(124,58,237,0.25);
          border-color: rgba(167,139,250,0.4);
          transform: translateY(-2px);
        }

        .vx-notification-dot {
          position: absolute;
          top: 7px;
          right: 7px;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #f472b6;
          box-shadow: 0 0 8px #f472b6;
        }

        .vx-profile-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 6px 9px;
          border: 1px solid transparent;
          border-radius: 12px;
          background: transparent;
          color: white;
          cursor: pointer;
          transition: 0.25s;
        }

        .vx-profile-btn:hover {
          background: rgba(139,92,246,0.12);
          border-color: rgba(167,139,250,0.2);
        }

        .vx-avatar {
          width: 37px;
          height: 37px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg,#8b5cf6,#4f46e5);
          color: white;
          font-size: 14px;
          font-weight: 800;
          box-shadow: 0 0 16px rgba(139,92,246,0.3);
        }

        .vx-popup {
          position: absolute;
          top: 55px;
          right: 0;
          width: 320px;
          max-width: calc(100vw - 30px);
          background: #1c1230;
          border: 1px solid rgba(167,139,250,0.2);
          border-radius: 15px;
          box-shadow: 0 18px 50px rgba(0,0,0,0.45);
          overflow: hidden;
          z-index: 50;
        }

        .vx-popup-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px;
          border-bottom: 1px solid rgba(167,139,250,0.12);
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
          border-bottom: 1px solid rgba(167,139,250,0.08);
          text-align: left;
          cursor: pointer;
          color: white;
          transition: 0.2s;
        }

        .vx-popup-item:hover {
          background: rgba(139,92,246,0.12);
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
          border: 1px solid rgba(167,139,250,0.2);
          border-radius: 14px;
          background: #1c1230;
          box-shadow: 0 18px 50px rgba(0,0,0,0.45);
          z-index: 50;
        }

        .vx-profile-menu button {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 11px;
          color: #c4b5fd;
          background: transparent;
          border: none;
          border-radius: 9px;
          cursor: pointer;
          text-align: left;
          font-size: 12px;
          transition: 0.2s;
        }

        .vx-profile-menu button:hover {
          background: rgba(139,92,246,0.15);
          color: white;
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
          <Sparkles size={15} color="#a78bfa" />
          <span className="vx-navbar-title">{currentTitle}</span>
        </div>

        <div className="vx-navbar-subtitle">
          Welcome back to your AI workspace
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
          <Search size={17} color="#a78bfa" />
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
                    <div style={{ color: "#9185a8", fontSize: 10, marginTop: 4 }}>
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
                      color: "#a78bfa",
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
                      color: "#9185a8",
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
                            color: "#a99fbd",
                            marginTop: 5,
                            lineHeight: 1.5,
                          }}
                        >
                          {notification.description}
                        </div>

                        <div
                          style={{
                            fontSize: 9,
                            color: "#817693",
                            marginTop: 6,
                          }}
                        >
                          {notification.time}
                        </div>
                      </div>

                      {!isRead && (
                        <span style={{ fontSize: 9, color: "#a78bfa" }}>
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

              <div style={{ fontSize: 10, color: "#9185a8", marginTop: 3 }}>
                Premium Member
              </div>
            </div>

            <ChevronDown size={15} color="#a99fbd" />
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
                    borderBottom: "1px solid rgba(167,139,250,0.12)",
                    marginBottom: 6,
                  }}
                >
                  <div style={{ fontSize: 12, fontWeight: 750 }}>
                    VisionX User
                  </div>

                  <div style={{ color: "#9185a8", fontSize: 10, marginTop: 4 }}>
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
                    background: "rgba(167,139,250,0.12)",
                    margin: "6px 0",
                  }}
                />

                <button
                  onClick={() => {
                    navigate("/login");
                    setShowProfile(false);
                  }}
                  style={{ color: "#f87171" }}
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
