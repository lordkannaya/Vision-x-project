
import { motion } from "framer-motion";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  User,
  ChartNoAxesCombined,
  FolderKanban,
  Image,
  Video,
  MessageSquare,
  CreditCard,
  Settings,
  Headphones,
  Plus,
  Sparkles,
  ChevronRight,
  Zap,
  History,
} from "lucide-react";

const menuItems = [
  {
    heading: "WORKSPACE",
    items: [
      { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
      { name: "Profile", path: "/profile", icon: User },
      { name: "Analytics", path: "/analytics", icon: ChartNoAxesCombined },
      { name: "Projects", path: "/projects", icon: FolderKanban },
    ],
  },
  {
    heading: "AI TOOLS",
    items: [
      { name: "Image Analyzer", path: "/image-analyzer", icon: Image },
      { name: "Video Analyzer", path: "/video-analyzer", icon: Video },
      { name: "AI Assistant", path: "/ai-chat", icon: MessageSquare },
      { name: "Analysis History", path: "/analysis-history", icon: History },
    ],
  },
  {
    heading: "ACCOUNT",
    items: [
      { name: "My Subscription", path: "/subscription", icon: CreditCard },
      { name: "Settings", path: "/settings", icon: Settings },
    ],
  },
];

function Sidebar() {
  const navigate = useNavigate();

  return (
    <aside
      className="visionx-sidebar"
      style={{
        position: "relative",
        zIndex: 20,
        flexShrink: 0,
        overflow: "hidden",
      }}
    >
      <style>{`
        .visionx-sidebar {
          display: flex;
          flex-direction: column;
          width: 250px;
          min-height: 100vh;
          padding: 22px 15px;
          background: var(--vx-surface);
          border-right: 1px solid rgba(var(--vx-border-rgb), 0.08);
          color: var(--vx-text);
        }

        .sidebar-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 4px 8px 25px;
          border-bottom: 1px solid rgba(var(--vx-border-rgb), 0.08);
          margin-bottom: 23px;
        }

        .sidebar-logo-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 43px;
          height: 43px;
          border-radius: 14px;
          color: var(--vx-text);
          background: var(--vx-brand-fill);
          font-size: 15px;
          font-weight: 700;
        }

        .sidebar-heading {
          color: var(--vx-subtle);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
          padding: 0 10px;
          margin: 19px 0 9px;
        }

        .sidebar-nav {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .sidebar-link {
          position: relative;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 11px 12px;
          border-radius: 11px;
          text-decoration: none;
          color: var(--vx-muted);
          font-size: 13px;
          font-weight: 550;
          transition: all 0.25s ease;
          overflow: hidden;
        }

        .sidebar-link:hover {
          color: var(--vx-text);
          background: rgba(195,151,109,0.09);
        }

        .sidebar-link.active {
          color: var(--vx-text);
          background: rgba(195,151,109,0.12);
          border: 1px solid rgba(194,151,109,0.18);
          box-shadow: inset 3px 0 0 var(--vx-accent);
        }

        .sidebar-link.active svg {
          color: var(--vx-accent-soft);
        }

        .sidebar-link span {
          flex: 1;
        }

        .sidebar-spacer {
          flex: 1;
          min-height: 20px;
        }

        .sidebar-pro-card {
          position: relative;
          overflow: hidden;
          padding: 16px;
          margin: 17px 2px 12px;
          border-radius: 15px;
          border: 1px solid rgba(194,151,109,0.2);
          background: var(--vx-surface-raised);
        }

        .sidebar-new-project {
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          padding: 11px;
          border: none;
          border-radius: 10px;
          background: var(--vx-brand-fill);
          color: var(--vx-text);
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          transition: 0.25s;
        }

        .sidebar-new-project:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 14px rgba(0,0,0,0.22);
        }

        .sidebar-support {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 11px;
          color: var(--vx-muted);
          font-size: 12px;
          text-decoration: none;
          border-radius: 10px;
          transition: 0.25s;
        }

        .sidebar-support:hover {
          color: var(--vx-text);
          background: rgba(195,151,109,0.09);
        }

        @media(max-width: 900px) {
          .visionx-sidebar {
            width: 220px;
          }
        }

        @media(max-width: 650px) {
          .visionx-sidebar {
            width: 70px;
            padding: 18px 8px;
          }

          .sidebar-logo {
            justify-content: center;
            padding: 4px 0 22px;
          }

          .sidebar-logo > div:last-child,
          .sidebar-heading,
          .sidebar-link span,
          .sidebar-pro-card,
          .sidebar-support span,
          .sidebar-link > svg:last-child {
            display: none;
          }

          .sidebar-link {
            justify-content: center;
            padding: 13px 8px;
          }

          .sidebar-link.active {
            box-shadow: inset 0 -2px 0 var(--vx-accent);
          }

          .sidebar-support {
            justify-content: center;
          }
        }
      `}</style>

      {/* LOGO */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">V</div>

        <div>
          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "-0.8px",
              color: "var(--vx-text)",
            }}
          >
            VisionX
          </div>

          <div
            style={{
              color: "var(--vx-subtle)",
              fontSize: 9,
              letterSpacing: 2,
              marginTop: 3,
            }}
          >
            WORKSPACE
          </div>
        </div>
      </div>

      {/* MENU */}
      <nav>
        {menuItems.map((section) => (
          <div key={section.heading}>
            <div className="sidebar-heading">
              {section.heading}
            </div>

            <div className="sidebar-nav">
              {section.items.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.path}>
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        `sidebar-link ${isActive ? "active" : ""}`
                      }
                    >
                      <Icon size={18} strokeWidth={1.8} />
                      <span>{item.name}</span>

                      <ChevronRight
                        size={14}
                        style={{ opacity: 0.5 }}
                      />
                    </NavLink>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="sidebar-spacer" />

      {/* PRO CARD */}
      <div
        className="sidebar-pro-card"
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 7,
            color: "var(--vx-accent-soft)",
            fontWeight: 750,
            fontSize: 12,
          }}
        >
          <Sparkles size={15} />
          VisionX Premium
        </div>

        <p
          style={{
            fontSize: 10,
            color: "var(--vx-muted)",
            lineHeight: 1.6,
            margin: "9px 0 13px",
          }}
        >
          Unlock advanced AI features and boost your productivity.
        </p>

        <motion.button
          className="sidebar-new-project"
          onClick={() => navigate("/subscription")}
          whileTap={{ scale: 0.96 }}
        >
          <Zap size={14} />
          Explore Plans
        </motion.button>
      </div>

      {/* NEW PROJECT */}
      <motion.button
        className="sidebar-new-project"
        onClick={() => navigate("/projects")}
        whileTap={{ scale: 0.96 }}
      >
        <Plus size={16} />
        New Project
      </motion.button>

      {/* SUPPORT */}
      <div style={{ marginTop: 10 }}>
        <NavLink to="/settings" className="sidebar-support">
          <Headphones size={17} />
          <span>Help & Support</span>
        </NavLink>
      </div>
    </aside>
  );
}

export default Sidebar;
