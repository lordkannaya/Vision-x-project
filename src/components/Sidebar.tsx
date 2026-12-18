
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
  BrainCircuit,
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
    <motion.aside
      className="visionx-sidebar"
      initial={{ x: -70, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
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
          background: linear-gradient(180deg, #170d29 0%, #10091d 100%);
          border-right: 1px solid rgba(167,139,250,0.15);
          color: #f8fafc;
        }

        .sidebar-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 4px 8px 25px;
          border-bottom: 1px solid rgba(167,139,250,0.12);
          margin-bottom: 23px;
        }

        .sidebar-logo-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 43px;
          height: 43px;
          border-radius: 14px;
          color: white;
          background: linear-gradient(135deg,#8b5cf6,#4f46e5);
          box-shadow: 0 0 24px rgba(139,92,246,0.4);
        }

        .sidebar-heading {
          color: #796d91;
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
          color: #a99fbd;
          font-size: 13px;
          font-weight: 550;
          transition: all 0.25s ease;
          overflow: hidden;
        }

        .sidebar-link:hover {
          color: #fff;
          background: rgba(139,92,246,0.12);
          transform: translateX(3px);
        }

        .sidebar-link.active {
          color: #fff;
          background: linear-gradient(
            100deg,
            rgba(124,58,237,0.28),
            rgba(79,70,229,0.12)
          );
          border: 1px solid rgba(167,139,250,0.22);
          box-shadow: inset 3px 0 0 #a78bfa, 0 5px 20px rgba(124,58,237,0.08);
        }

        .sidebar-link.active svg {
          color: #c4b5fd;
          filter: drop-shadow(0 0 5px rgba(167,139,250,0.55));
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
          border: 1px solid rgba(167,139,250,0.2);
          background: linear-gradient(
            135deg,
            rgba(124,58,237,0.2),
            rgba(37,99,235,0.12)
          );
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
          background: linear-gradient(110deg,#7c3aed,#4f46e5);
          color: white;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          transition: 0.25s;
        }

        .sidebar-new-project:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 20px rgba(124,58,237,0.35);
        }

        .sidebar-support {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 11px;
          color: #a99fbd;
          font-size: 12px;
          text-decoration: none;
          border-radius: 10px;
          transition: 0.25s;
        }

        .sidebar-support:hover {
          color: white;
          background: rgba(139,92,246,0.12);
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
            box-shadow: inset 0 -2px 0 #a78bfa;
          }

          .sidebar-support {
            justify-content: center;
          }
        }
      `}</style>

      {/* LOGO */}
      <motion.div
        className="sidebar-logo"
        whileHover={{ scale: 1.03 }}
      >
        <motion.div
          className="sidebar-logo-icon"
          animate={{
            boxShadow: [
              "0 0 15px rgba(139,92,246,0.25)",
              "0 0 30px rgba(139,92,246,0.55)",
              "0 0 15px rgba(139,92,246,0.25)",
            ],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <BrainCircuit size={25} />
        </motion.div>

        <div>
          <div
            style={{
              fontSize: 20,
              fontWeight: 850,
              letterSpacing: "-0.8px",
              background: "linear-gradient(90deg,#fff,#c4b5fd)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            VisionX
          </div>

          <div
            style={{
              color: "#827696",
              fontSize: 9,
              letterSpacing: 2,
              marginTop: 3,
            }}
          >
            AI INTELLIGENCE
          </div>
        </div>
      </motion.div>

      {/* MENU */}
      <nav>
        {menuItems.map((section, sectionIndex) => (
          <div key={section.heading}>
            <motion.div
              className="sidebar-heading"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: sectionIndex * 0.1 }}
            >
              {section.heading}
            </motion.div>

            <div className="sidebar-nav">
              {section.items.map((item, itemIndex) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.12 + sectionIndex * 0.1 + itemIndex * 0.04,
                    }}
                    whileHover={{ x: 3 }}
                  >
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
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="sidebar-spacer" />

      {/* PRO CARD */}
      <motion.div
        className="sidebar-pro-card"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 7,
            color: "#c4b5fd",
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
            color: "#a99fbd",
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
      </motion.div>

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
      <motion.div
        whileHover={{ x: 3 }}
        style={{ marginTop: 10 }}
      >
        <NavLink to="/settings" className="sidebar-support">
          <Headphones size={17} />
          <span>Help & Support</span>
        </NavLink>
      </motion.div>
    </motion.aside>
  );
}

export default Sidebar;
