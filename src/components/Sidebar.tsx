
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  User,
  ChartNoAxesColumn,
  FolderKanban,
  CreditCard,
  Settings,
  Zap,
  Plus,
  Headphones,
  Sparkles,
  ScanSearch,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Profile", path: "/profile", icon: User },
  { name: "Analytics", path: "/analytics", icon: ChartNoAxesColumn },
  { name: "Projects", path: "/projects", icon: FolderKanban },
  { name: "AI Image Analyzer", path: "/image-analyzer", icon: ScanSearch },
  { name: "My Subscription", path: "/subscription", icon: CreditCard },
  { name: "Settings", path: "/settings", icon: Settings },
];

function Sidebar() {
  const navigate = useNavigate();

  return (
    <aside className="visionx-sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">
          <Zap size={24} color="white" fill="white" />
        </div>

        <div>
          <h2>VisionX</h2>
          <span>AI WORKSPACE</span>
        </div>
      </div>

      {/* Main Menu */}
      <p className="sidebar-heading">MAIN MENU</p>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* New Project */}
      <button
        className="sidebar-new-project"
        onClick={() => navigate("/projects")}
      >
        <Plus size={18} />
        <span>New Project</span>
      </button>

      <div className="sidebar-spacer" />

      {/* Pro Card */}
      <div className="sidebar-pro-card">
        <Sparkles size={22} color="#c4b5fd" />

        <h3>VisionX Pro</h3>

        <p>
          Unlock more AI-powered features and tools.
        </p>

        <button onClick={() => navigate("/subscription")}>
          Upgrade Plan
        </button>
      </div>

      {/* Support */}
      <button
        className="sidebar-support"
        onClick={() => navigate("/settings")}
      >
        <Headphones size={19} />
        <span>Support & Settings</span>
      </button>
    </aside>
  );
}

export default Sidebar;
