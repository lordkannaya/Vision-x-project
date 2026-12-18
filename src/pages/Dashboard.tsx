
import { useEffect, useState, type CSSProperties } from "react";
import { motion } from "framer-motion";
import {
  FolderKanban,
  Users,
  BrainCircuit,
  TrendingUp,
  ArrowUpRight,
  Activity,
  Image as ImageIcon,
  Video,
  MessageSquare,
  Plus,
  Clock,
  CheckCircle2,
  Sparkles,
  Cpu,
  Database,
  Gauge,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useNavigate } from "react-router-dom";

// -------------------- INTERFACES --------------------

interface Project {
  id: number;
  name: string;
  status: string;
  progress: number;
}

interface AnalysisHistory {
  id: string;
  type: "Image" | "Video" | "AI Chat";
  fileName: string;
  status: string;
  createdAt: string;
}

// -------------------- CHART DATA --------------------

const growthData = [
  { month: "Jan", users: 400, analyses: 250 },
  { month: "Feb", users: 550, analyses: 350 },
  { month: "Mar", users: 480, analyses: 310 },
  { month: "Apr", users: 700, analyses: 480 },
  { month: "May", users: 650, analyses: 420 },
  { month: "Jun", users: 850, analyses: 600 },
  { month: "Jul", users: 780, analyses: 550 },
  { month: "Aug", users: 1000, analyses: 720 },
  { month: "Sep", users: 920, analyses: 680 },
  { month: "Oct", users: 1150, analyses: 850 },
  { month: "Nov", users: 1080, analyses: 790 },
  { month: "Dec", users: 1350, analyses: 1050 },
];

// -------------------- QUICK ACTIONS --------------------

const quickActions = [
  {
    title: "Image Analyzer",
    description: "Analyze images with AI",
    icon: ImageIcon,
    color: "#a78bfa",
    path: "/image-analyzer",
  },
  {
    title: "Video Analyzer",
    description: "Extract insights from videos",
    icon: Video,
    color: "#22d3ee",
    path: "/video-analyzer",
  },
  {
    title: "AI Assistant",
    description: "Chat with your AI assistant",
    icon: MessageSquare,
    color: "#f472b6",
    path: "/ai-chat",
  },
  {
    title: "My Projects",
    description: "Manage your workspace",
    icon: FolderKanban,
    color: "#34d399",
    path: "/projects",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

// -------------------- HELPER FUNCTIONS --------------------

function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const timestamp = date.getTime();

  if (Number.isNaN(timestamp)) return "Recently";

  const seconds = Math.max(
    0,
    Math.floor((Date.now() - timestamp) / 1000)
  );

  if (seconds < 60) return "Just now";

  const minutes = Math.floor(seconds / 60);

  if (minutes < 60) {
    return `${minutes} minutes ago`;
  }

  const hours = Math.floor(minutes / 60);

  if (hours < 24) {
    return `${hours} hours ago`;
  }

  const days = Math.floor(hours / 24);

  return `${days} days ago`;
}

// -------------------- ANIMATED COUNTER --------------------

function AnimatedCounter({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame = 0;
    const duration = 1200;
    const totalFrames = 60;
    const increment = value / totalFrames;

    const timer = window.setInterval(() => {
      frame++;

      setCount(
        Math.min(Math.round(increment * frame), value)
      );

      if (frame >= totalFrames) {
        window.clearInterval(timer);
      }
    }, duration / totalFrames);

    return () => window.clearInterval(timer);
  }, [value]);

  return (
    <>
      {count.toLocaleString()}
      {suffix}
    </>
  );
}

// -------------------- DASHBOARD --------------------

function Dashboard() {
  const navigate = useNavigate();

  const [projects, setProjects] = useState<Project[]>([]);
  const [history, setHistory] = useState<AnalysisHistory[]>([]);
  const [period, setPeriod] = useState("12 Months");

  // -------------------- LOAD LOCAL STORAGE DATA --------------------

  useEffect(() => {
    const loadDashboardData = () => {
      try {
        const savedProjects = localStorage.getItem(
          "visionx-projects"
        );

        const savedHistory = localStorage.getItem(
          "visionx-analysis-history"
        );

        const parsedProjects = savedProjects
          ? JSON.parse(savedProjects)
          : [];

        const parsedHistory = savedHistory
          ? JSON.parse(savedHistory)
          : [];

        setProjects(
          Array.isArray(parsedProjects)
            ? parsedProjects
            : []
        );

        setHistory(
          Array.isArray(parsedHistory)
            ? parsedHistory
            : []
        );
      } catch (error) {
        console.error(
          "Dashboard data loading failed:",
          error
        );

        setProjects([]);
        setHistory([]);
      }
    };

    // Initial load
    loadDashboardData();

    // Other browser tabs
    window.addEventListener("storage", loadDashboardData);

    // Same-tab history changes
    window.addEventListener(
      "visionx-history-updated",
      loadDashboardData
    );

    return () => {
      window.removeEventListener(
        "storage",
        loadDashboardData
      );

      window.removeEventListener(
        "visionx-history-updated",
        loadDashboardData
      );
    };
  }, []);

  // -------------------- ANALYSIS COUNTS --------------------

  const imageCount = history.filter(
    (item) => item.type === "Image"
  ).length;

  const videoCount = history.filter(
    (item) => item.type === "Video"
  ).length;

  const chatCount = history.filter(
    (item) => item.type === "AI Chat"
  ).length;

  const totalAnalyses = imageCount + videoCount;

  // -------------------- RECENT HISTORY --------------------

  const recentHistory = [...history]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    )
    .slice(0, 4);

  // -------------------- CHART FILTER --------------------

  const filteredData =
    period === "7 Days"
      ? growthData.slice(-2)
      : period === "30 Days"
        ? growthData.slice(-4)
        : growthData;

  // -------------------- DASHBOARD STATS --------------------

  const stats = [
    {
      title: "Total Projects",
      value: projects.length,
      suffix: "",
      change: "Live",
      icon: FolderKanban,
      color: "#a78bfa",
      description: "Projects saved in your workspace",
    },
    {
      title: "Active Users",
      value: 1284,
      suffix: "",
      change: "+8.2%",
      icon: Users,
      color: "#22d3ee",
      description: "Demo statistics",
    },
    {
      title: "AI Analyses",
      value: totalAnalyses,
      suffix: "",
      change: "Live",
      icon: BrainCircuit,
      color: "#f472b6",
      description: `Image: ${imageCount} | Video: ${videoCount} | Chat: ${chatCount}`,
    },
    {
      title: "Success Rate",
      value: 98,
      suffix: "%",
      change: "+2.4%",
      icon: TrendingUp,
      color: "#34d399",
      description: "Demo statistics",
    },
  ];

  const recentProjects = projects.slice(0, 4);

  // -------------------- ACTIVITY ICON --------------------

  const getActivityDetails = (type: AnalysisHistory["type"]) => {
    if (type === "Image") {
      return {
        icon: ImageIcon,
        color: "#a78bfa",
        title: "Image analysis completed",
      };
    }

    if (type === "Video") {
      return {
        icon: Video,
        color: "#22d3ee",
        title: "Video analysis completed",
      };
    }

    return {
      icon: MessageSquare,
      color: "#f472b6",
      title: "AI Chat Message",
    };
  };

  // -------------------- UI --------------------

  return (
    <div className="vx-dashboard">
      <style>{`

        .vx-dashboard {
          position: relative;
          min-height: 100vh;
          padding: 30px;
          overflow: hidden;
          color: #f8fafc;
          background: #0b0718;
          isolation: isolate;
        }

        .vx-dashboard * {
          box-sizing: border-box;
        }

        .vx-dashboard::before,
        .vx-dashboard::after {
          content: "";
          position: absolute;
          width: 360px;
          height: 360px;
          border-radius: 50%;
          filter: blur(110px);
          opacity: .16;
          z-index: -1;
          pointer-events: none;
          animation: vxFloat 12s ease-in-out infinite alternate;
        }

        .vx-dashboard::before {
          background: #9333ea;
          top: -130px;
          right: -100px;
        }

        .vx-dashboard::after {
          background: #0891b2;
          bottom: 10%;
          left: -180px;
          animation-delay: -5s;
        }

        @keyframes vxFloat {
          0% {
            transform: translate(0, 0) scale(1);
          }

          100% {
            transform: translate(65px, 45px) scale(1.25);
          }
        }

        @keyframes vxPulse {
          0%, 100% {
            opacity: .55;
            transform: scale(.9);
          }

          50% {
            opacity: 1;
            transform: scale(1.15);
          }
        }

        @keyframes vxGlow {
          0%, 100% {
            box-shadow: 0 0 12px rgba(139,92,246,.08);
          }

          50% {
            box-shadow: 0 0 25px rgba(139,92,246,.22);
          }
        }

        @keyframes vxProgress {
          from {
            width: 0;
          }
        }

        .vx-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 30px;
          flex-wrap: wrap;
        }

        .vx-heading h1 {
          font-size: clamp(25px, 3vw, 32px);
          font-weight: 750;
          letter-spacing: -1px;
          margin: 0;
        }

        .vx-gradient-text {
          background: linear-gradient(90deg, #c4b5fd, #22d3ee);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .vx-heading p {
          color: #938ba8;
          margin: 9px 0 0;
          font-size: 14px;
        }

        .vx-primary-btn {
          display: flex;
          align-items: center;
          gap: 9px;
          border: 1px solid rgba(196,181,253,.3);
          background: linear-gradient(110deg, #7c3aed, #4f46e5);
          color: white;
          padding: 12px 18px;
          border-radius: 12px;
          font-weight: 650;
          cursor: pointer;
          transition: .3s ease;
          box-shadow: 0 5px 22px rgba(124,58,237,.25);
        }

        .vx-primary-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 30px rgba(124,58,237,.45);
        }

        .vx-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-bottom: 24px;
        }

        .vx-stat-card {
          position: relative;
          overflow: hidden;
          min-width: 0;
          padding: 21px;
          border: 1px solid rgba(167,139,250,.13);
          border-radius: 17px;
          background: linear-gradient(145deg, rgba(31,24,53,.92), rgba(17,13,32,.94));
          transition: transform .35s ease, border-color .35s ease, box-shadow .35s ease;
          animation: vxGlow 5s ease-in-out infinite;
        }

        .vx-stat-card:nth-child(2) {
          animation-delay: .6s;
        }

        .vx-stat-card:nth-child(3) {
          animation-delay: 1.2s;
        }

        .vx-stat-card:nth-child(4) {
          animation-delay: 1.8s;
        }

        .vx-stat-card::after {
          content: "";
          position: absolute;
          width: 120px;
          height: 120px;
          border-radius: 50%;
          background: var(--accent);
          filter: blur(75px);
          opacity: .17;
          right: -35px;
          top: -45px;
          pointer-events: none;
        }

        .vx-stat-card:hover {
          transform: translateY(-8px) scale(1.015);
          border-color: var(--accent);
          box-shadow: 0 15px 35px rgba(0,0,0,.25);
        }

        .vx-stat-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        .vx-stat-icon {
          width: 45px;
          height: 45px;
          border-radius: 13px;
          display: grid;
          place-items: center;
          background: color-mix(in srgb, var(--accent) 15%, transparent);
          color: var(--accent);
        }

        .vx-change {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 12px;
          font-weight: 650;
          color: #34d399;
        }

        .vx-stat-value {
          font-size: 30px;
          font-weight: 750;
          margin-top: 21px;
          letter-spacing: -.8px;
        }

        .vx-stat-title {
          font-size: 13px;
          color: #aaa1bd;
          margin-top: 5px;
        }

        .vx-stat-description {
          font-size: 11px;
          color: #777088;
          margin-top: 13px;
          overflow-wrap: anywhere;
        }

        .vx-main-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.65fr) minmax(270px, .85fr);
          gap: 20px;
          margin-bottom: 22px;
        }

        .vx-panel {
          min-width: 0;
          padding: 22px;
          border: 1px solid rgba(167,139,250,.13);
          border-radius: 17px;
          background: rgba(24,18,42,.82);
          backdrop-filter: blur(16px);
        }

        .vx-panel-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-bottom: 22px;
        }

        .vx-panel-title {
          font-size: 16px;
          font-weight: 700;
          margin: 0;
        }

        .vx-panel-subtitle {
          font-size: 12px;
          color: #8e86a3;
          margin-top: 5px;
        }

        .vx-select {
          background: #211a36;
          border: 1px solid #39304e;
          border-radius: 9px;
          color: #ddd6fe;
          padding: 9px 12px;
          outline: none;
          font-size: 12px;
        }

        .vx-chart {
          width: 100%;
          height: 270px;
        }

        .vx-chart-legend {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
          margin-top: 15px;
          color: #a9a1b9;
          font-size: 12px;
        }

        .vx-legend-item {
          display: flex;
          align-items: center;
          gap: 7px;
        }

        .vx-legend-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .vx-neural {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 13px;
          border-radius: 12px;
          background: rgba(16,185,129,.08);
          border: 1px solid rgba(52,211,153,.15);
          margin-bottom: 20px;
        }

        .vx-pulse {
          width: 9px;
          height: 9px;
          background: #34d399;
          border-radius: 50%;
          animation: vxPulse 1.5s infinite;
          box-shadow: 0 0 12px #34d399;
        }

        .vx-neural strong {
          font-size: 12px;
          color: #6ee7b7;
        }

        .vx-neural span:last-child {
          font-size: 11px;
          color: #8f9a9b;
          margin-left: auto;
        }

        .vx-activity-list {
          display: flex;
          flex-direction: column;
          gap: 19px;
        }

        .vx-activity-item {
          display: flex;
          gap: 12px;
          align-items: flex-start;
          min-width: 0;
        }

        .vx-activity-icon {
          width: 36px;
          height: 36px;
          min-width: 36px;
          display: grid;
          place-items: center;
          border-radius: 11px;
          background: rgba(167,139,250,.12);
        }

        .vx-activity-item strong {
          display: block;
          font-size: 12px;
          font-weight: 650;
        }

        .vx-activity-item p {
          font-size: 11px;
          color: #8e86a3;
          margin: 5px 0;
        }

        .vx-activity-item small {
          font-size: 10px;
          color: #69627c;
        }

        .vx-quick-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 15px;
          margin-bottom: 22px;
        }

        .vx-quick-card {
          position: relative;
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 18px;
          min-width: 0;
          text-align: left;
          border: 1px solid rgba(167,139,250,.13);
          border-radius: 15px;
          background: rgba(24,18,42,.85);
          color: white;
          cursor: pointer;
          transition: .3s ease;
        }

        .vx-quick-card:hover {
          transform: translateY(-6px);
          border-color: var(--accent);
          box-shadow: 0 10px 30px color-mix(in srgb, var(--accent) 16%, transparent);
          background: rgba(38,29,62,.95);
        }

        .vx-quick-icon {
          width: 43px;
          height: 43px;
          min-width: 43px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          color: var(--accent);
          background: color-mix(in srgb, var(--accent) 14%, transparent);
        }

        .vx-quick-card strong {
          display: block;
          font-size: 12px;
        }

        .vx-quick-card p {
          margin: 5px 0 0;
          color: #8e86a3;
          font-size: 10px;
          line-height: 1.5;
        }

        .vx-bottom-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.25fr) minmax(250px, .75fr);
          gap: 20px;
        }

        .vx-project-row {
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 13px 0;
          border-bottom: 1px solid rgba(167,139,250,.09);
        }

        .vx-project-row:last-child {
          border-bottom: none;
        }

        .vx-project-icon {
          width: 37px;
          height: 37px;
          min-width: 37px;
          border-radius: 10px;
          background: rgba(139,92,246,.14);
          color: #c4b5fd;
          display: grid;
          place-items: center;
        }

        .vx-project-info {
          flex: 1;
          min-width: 0;
        }

        .vx-project-info strong {
          font-size: 12px;
          display: block;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .vx-project-info span {
          font-size: 10px;
          color: #89819c;
          display: block;
          margin-top: 5px;
        }

        .vx-progress-track {
          width: 100%;
          height: 5px;
          background: #302744;
          border-radius: 10px;
          overflow: hidden;
          margin-top: 9px;
        }

        .vx-progress-fill {
          height: 100%;
          border-radius: 10px;
          background: linear-gradient(90deg, #8b5cf6, #22d3ee);
          animation: vxProgress 1.4s ease both;
        }

        .vx-progress-value {
          color: #c4b5fd;
          font-size: 11px;
          min-width: 35px;
          text-align: right;
        }

        .vx-performance-item {
          margin-bottom: 21px;
        }

        .vx-performance-top {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          font-size: 12px;
          margin-bottom: 10px;
        }

        .vx-performance-top span {
          color: #a9a1b9;
        }

        .vx-performance-top strong {
          color: #ddd6fe;
        }

        .vx-performance-track {
          height: 7px;
          background: #302744;
          border-radius: 10px;
          overflow: hidden;
        }

        .vx-performance-fill {
          height: 100%;
          border-radius: 10px;
          background: linear-gradient(90deg, #8b5cf6, #22d3ee);
          animation: vxProgress 1.5s ease both;
        }

        .vx-empty {
          text-align: center;
          padding: 25px 10px;
          color: #8e86a3;
          font-size: 12px;
        }

        .vx-empty svg {
          margin-bottom: 10px;
          color: #a78bfa;
        }

        @media (max-width: 1100px) {
          .vx-stats-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .vx-quick-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .vx-main-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 700px) {
          .vx-dashboard {
            padding: 18px 13px;
          }

          .vx-bottom-grid {
            grid-template-columns: 1fr;
          }

          .vx-stat-card {
            padding: 16px;
          }

          .vx-stat-value {
            font-size: 25px;
          }

          .vx-panel {
            padding: 16px;
          }
        }

        @media (max-width: 430px) {
          .vx-stats-grid {
            gap: 10px;
          }

          .vx-quick-grid {
            grid-template-columns: 1fr;
          }

          .vx-stat-title {
            font-size: 11px;
          }

          .vx-stat-description {
            font-size: 10px;
          }

          .vx-heading p {
            font-size: 12px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .vx-dashboard *,
          .vx-dashboard::before,
          .vx-dashboard::after {
            animation: none !important;
            transition: none !important;
          }
        }

      `}</style>

      {/* HEADER */}

      <motion.div
        className="vx-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="vx-heading">
          <h1>
            Welcome to{" "}
            <span className="vx-gradient-text">
              VisionX
            </span>
          </h1>

          <p>
            Your intelligent AI workspace. Here's what's happening today.
          </p>
        </div>

        <motion.button
          className="vx-primary-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/projects")}
        >
          <Plus size={17} />
          New Project
        </motion.button>
      </motion.div>

      {/* STATISTICS */}

      <motion.div
        className="vx-stats-grid"
        initial="hidden"
        animate="visible"
        variants={{
          visible: {
            transition: {
              staggerChildren: 0.12,
            },
          },
        }}
      >
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <motion.div
              key={stat.title}
              className="vx-stat-card"
              style={
                { "--accent": stat.color } as CSSProperties
              }
              variants={cardVariants}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -7, scale: 1.02 }}
            >
              <div className="vx-stat-top">
                <div className="vx-stat-icon">
                  <Icon size={21} />
                </div>

                <span className="vx-change">
                  <TrendingUp size={13} />
                  {stat.change}
                </span>
              </div>

              <div className="vx-stat-value">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                />
              </div>

              <div className="vx-stat-title">
                {stat.title}
              </div>

              <div className="vx-stat-description">
                {stat.description}
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* CHART + NEURAL ACTIVITY */}

      <div className="vx-main-grid">

        {/* PERFORMANCE CHART */}

        <motion.section
          className="vx-panel"
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="vx-panel-header">
            <div>
              <h2 className="vx-panel-title">
                Performance Overview
              </h2>

              <div className="vx-panel-subtitle">
                AI activity and user growth
              </div>
            </div>

            <select
              className="vx-select"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
            >
              <option>12 Months</option>
              <option>30 Days</option>
              <option>7 Days</option>
            </select>
          </div>

          <div className="vx-chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={filteredData}>
                <defs>
                  <linearGradient
                    id="usersGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor="#a78bfa"
                      stopOpacity={0.35}
                    />

                    <stop
                      offset="95%"
                      stopColor="#a78bfa"
                      stopOpacity={0}
                    />
                  </linearGradient>

                  <linearGradient
                    id="analysisGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor="#22d3ee"
                      stopOpacity={0.3}
                    />

                    <stop
                      offset="95%"
                      stopColor="#22d3ee"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(167,139,250,.10)"
                  vertical={false}
                />

                <XAxis
                  dataKey="month"
                  stroke="#817991"
                  tick={{ fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  stroke="#817991"
                  tick={{ fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  contentStyle={{
                    background: "#1c1530",
                    border: "1px solid #49366d",
                    borderRadius: 10,
                    color: "#fff",
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="users"
                  stroke="#a78bfa"
                  strokeWidth={3}
                  fill="url(#usersGradient)"
                  animationDuration={1800}
                />

                <Area
                  type="monotone"
                  dataKey="analyses"
                  stroke="#22d3ee"
                  strokeWidth={3}
                  fill="url(#analysisGradient)"
                  animationDuration={2000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="vx-chart-legend">
            <div className="vx-legend-item">
              <span
                className="vx-legend-dot"
                style={{ background: "#a78bfa" }}
              />
              Active Users
            </div>

            <div className="vx-legend-item">
              <span
                className="vx-legend-dot"
                style={{ background: "#22d3ee" }}
              />
              AI Analyses
            </div>
          </div>
        </motion.section>

        {/* NEURAL ACTIVITY */}

        <motion.section
          className="vx-panel"
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="vx-panel-header">
            <div>
              <h2 className="vx-panel-title">
                Neural Activity
              </h2>

              <div className="vx-panel-subtitle">
                Your recent analysis history
              </div>
            </div>

            <Activity color="#34d399" size={21} />
          </div>

          <div className="vx-neural">
            <span className="vx-pulse" />
            <strong>All Systems Operational</strong>
            <span>LIVE</span>
          </div>

          <div className="vx-activity-list">
            {recentHistory.length > 0 ? (
              recentHistory.map((item, index) => {
                const details = getActivityDetails(item.type);
                const Icon = details.icon;

                return (
                  <motion.div
                    className="vx-activity-item"
                    key={item.id}
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.5 + index * 0.15,
                    }}
                  >
                    <div
                      className="vx-activity-icon"
                      style={{ color: details.color }}
                    >
                      <Icon size={17} />
                    </div>

                    <div style={{ minWidth: 0 }}>
                      <strong>{details.title}</strong>

                      <p
                        style={{
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          maxWidth: "220px",
                        }}
                      >
                        {item.fileName}
                      </p>

                      <small>
                        <Clock
                          size={10}
                          style={{
                            display: "inline",
                            marginRight: 4,
                          }}
                        />

                        {formatTimeAgo(item.createdAt)}
                      </small>
                    </div>
                  </motion.div>
                );
              })
            ) : (
              <div className="vx-empty">
                <Activity size={30} />

                <div>No recent activity yet.</div>

                <p>
                  Your image, video and chat history will appear here.
                </p>
              </div>
            )}
          </div>
        </motion.section>
      </div>

      {/* QUICK LAUNCH */}

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35 }}
      >
        <div className="vx-panel-header">
          <div>
            <h2 className="vx-panel-title">
              Quick Launch
            </h2>

            <div className="vx-panel-subtitle">
              Jump into your favorite AI tools
            </div>
          </div>

          <Sparkles size={20} color="#a78bfa" />
        </div>

        <div className="vx-quick-grid">
          {quickActions.map((action, index) => {
            const Icon = action.icon;

            return (
              <motion.button
                key={action.title}
                className="vx-quick-card"
                style={
                  { "--accent": action.color } as CSSProperties
                }
                onClick={() => navigate(action.path)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.45 + index * 0.12,
                }}
                whileHover={{ y: -7, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                <div className="vx-quick-icon">
                  <Icon size={21} />
                </div>

                <div style={{ flex: 1 }}>
                  <strong>{action.title}</strong>

                  <p>{action.description}</p>
                </div>

                <ArrowUpRight size={17} color="#817991" />
              </motion.button>
            );
          })}
        </div>
      </motion.section>

      {/* RECENT PROJECTS + SYSTEM PERFORMANCE */}

      <div className="vx-bottom-grid">

        {/* RECENT PROJECTS */}

        <motion.section
          className="vx-panel"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="vx-panel-header">
            <div>
              <h2 className="vx-panel-title">
                Recent Projects
              </h2>

              <div className="vx-panel-subtitle">
                Your latest workspace activity
              </div>
            </div>

            <button
              onClick={() => navigate("/projects")}
              style={{
                border: "none",
                background: "transparent",
                color: "#a78bfa",
                cursor: "pointer",
                fontSize: 12,
              }}
            >
              View All →
            </button>
          </div>

          {recentProjects.length > 0 ? (
            recentProjects.map((project, index) => (
              <motion.div
                className="vx-project-row"
                key={project.id}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: 0.6 + index * 0.12,
                }}
              >
                <div className="vx-project-icon">
                  <FolderKanban size={18} />
                </div>

                <div className="vx-project-info">
                  <strong>{project.name}</strong>

                  <span>
                    {project.status || "In Progress"}
                  </span>

                  <div className="vx-progress-track">
                    <div
                      className="vx-progress-fill"
                      style={{
                        width: `${Math.min(
                          100,
                          Math.max(0, project.progress || 0)
                        )}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="vx-progress-value">
                  {project.progress || 0}%
                </div>
              </motion.div>
            ))
          ) : (
            <div className="vx-empty">
              <FolderKanban size={30} />

              <div>No projects created yet.</div>

              <p>
                Create your first project to see it here.
              </p>

              <button
                className="vx-primary-btn"
                style={{ margin: "15px auto 0" }}
                onClick={() => navigate("/projects")}
              >
                <Plus size={15} />
                Create Project
              </button>
            </div>
          )}
        </motion.section>

        {/* SYSTEM PERFORMANCE */}

        <motion.section
          className="vx-panel"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="vx-panel-header">
            <div>
              <h2 className="vx-panel-title">
                System Performance
              </h2>

              <div className="vx-panel-subtitle">
                Demo performance indicators
              </div>
            </div>

            <Gauge size={21} color="#a78bfa" />
          </div>

          {[
            {
              name: "CPU Usage",
              value: 68,
              icon: Cpu,
            },
            {
              name: "Memory Usage",
              value: 42,
              icon: Database,
            },
            {
              name: "AI Processing",
              value: 85,
              icon: BrainCircuit,
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="vx-performance-item"
                key={item.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  delay: 0.8 + index * 0.2,
                }}
              >
                <div className="vx-performance-top">
                  <span>
                    <Icon
                      size={13}
                      style={{
                        display: "inline",
                        marginRight: 7,
                      }}
                    />

                    {item.name}
                  </span>

                  <strong>{item.value}%</strong>
                </div>

                <div className="vx-performance-track">
                  <motion.div
                    className="vx-performance-fill"
                    initial={{ width: 0 }}
                    animate={{
                      width: `${item.value}%`,
                    }}
                    transition={{
                      duration: 1.5,
                      delay: 0.8 + index * 0.2,
                      ease: "easeOut",
                    }}
                  />
                </div>
              </motion.div>
            );
          })}

          <div
            style={{
              marginTop: 25,
              padding: 13,
              borderRadius: 11,
              background: "rgba(139,92,246,.09)",
              border: "1px solid rgba(139,92,246,.15)",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <CheckCircle2 size={18} color="#34d399" />

            <span
              style={{
                fontSize: 11,
                color: "#b8aecb",
              }}
            >
              Performance indicators are demo values.
            </span>
          </div>
        </motion.section>
      </div>
    </div>
  );
}

export default Dashboard;
