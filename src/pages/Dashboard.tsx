
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FolderKanban,
  Users,
  Wallet,
  Activity,
  BrainCircuit,
  Zap,
  Rocket,
  ArrowUpRight,
  Clock,
  Sparkles,
  CheckCircle2,
  Plus,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

interface Project {
  id: number;
  name: string;
  status: string;
  progress: number;
}

const growthData = [
  { month: "Jan", projects: 20, activity: 12 },
  { month: "Feb", projects: 35, activity: 18 },
  { month: "Mar", projects: 28, activity: 25 },
  { month: "Apr", projects: 55, activity: 30 },
  { month: "May", projects: 43, activity: 48 },
  { month: "Jun", projects: 75, activity: 55 },
  { month: "Jul", projects: 60, activity: 68 },
  { month: "Aug", projects: 90, activity: 75 },
];

const revenueData = [
  { month: "Jan", revenue: 1200 },
  { month: "Feb", revenue: 1800 },
  { month: "Mar", revenue: 1500 },
  { month: "Apr", revenue: 2400 },
  { month: "May", revenue: 2000 },
  { month: "Jun", revenue: 3200 },
  { month: "Jul", revenue: 2800 },
];

const activityItems = [
  {
    title: "AI Model Optimized",
    description: "Your AI model performance improved.",
    time: "2 min ago",
    icon: BrainCircuit,
    color: "#a78bfa",
  },
  {
    title: "New Project Created",
    description: "A new project was added to VisionX.",
    time: "15 min ago",
    icon: Rocket,
    color: "#38bdf8",
  },
  {
    title: "Analytics Updated",
    description: "Your analytics report is ready.",
    time: "1 hour ago",
    icon: Activity,
    color: "#34d399",
  },
  {
    title: "System Running",
    description: "All systems are operating normally.",
    time: "2 hours ago",
    icon: CheckCircle2,
    color: "#fbbf24",
  },
];

function Dashboard() {
  const navigate = useNavigate();

  const [projects] = useState<Project[]>(() => {
    try {
      const saved = localStorage.getItem("visionx-projects");
      return saved ? (JSON.parse(saved) as Project[]) : [];
    } catch {
      return [];
    }
  });

  const cards = [
    {
      title: "Total Projects",
      value: projects.length.toString(),
      change: "Your workspace",
      icon: FolderKanban,
      color: "#a78bfa",
      gradient: "linear-gradient(135deg,#6d28d9,#a78bfa)",
      bars: [20, 35, 25, 55, 42, 70, 50],
    },
    {
      title: "Active Users",
      value: "120",
      change: "+12% this month",
      icon: Users,
      color: "#38bdf8",
      gradient: "linear-gradient(135deg,#0284c7,#38bdf8)",
      bars: [25, 45, 35, 65, 40, 75, 60],
    },
    {
      title: "Revenue",
      value: "$5,400",
      change: "+18% this month",
      icon: Wallet,
      color: "#34d399",
      gradient: "linear-gradient(135deg,#059669,#34d399)",
      bars: [30, 20, 45, 75, 55, 90, 65],
    },
  ];

  const recentProjects = [...projects].reverse().slice(0, 5);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#10051f",
        color: "#f8fafc",
        padding: "30px",
        boxSizing: "border-box",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
          marginBottom: "28px",
        }}
      >
        <div>
          <p
            style={{
              color: "#a78bfa",
              fontSize: "11px",
              letterSpacing: "2px",
              fontWeight: "bold",
              marginBottom: "8px",
            }}
          >
            VISIONX / OVERVIEW
          </p>

          <h1
            style={{
              fontSize: "30px",
              margin: 0,
              color: "#ffffff",
              letterSpacing: "-1px",
            }}
          >
            Systems Overview
          </h1>

          <p
            style={{
              color: "#a69ab9",
              fontSize: "13px",
              marginTop: "9px",
            }}
          >
            Your intelligent workspace is running smoothly.
            Welcome back to VisionX.
          </p>
        </div>

        <button
          onClick={() => navigate("/projects")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "9px",
            border: "none",
            borderRadius: "30px",
            padding: "12px 20px",
            background: "linear-gradient(100deg,#7c3aed,#22d3ee)",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 0 22px #7c3aed55",
          }}
        >
          <Plus size={18} />
          New Project
        </button>
      </div>

      {/* STATISTICS CARDS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))",
          gap: "18px",
          marginBottom: "22px",
        }}
      >
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              style={{
                background: "linear-gradient(145deg,#26123e,#1b0d30)",
                border: "1px solid #43275d",
                borderRadius: "17px",
                padding: "22px",
                minWidth: 0,
                boxShadow: "0 8px 25px #00000025",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    color: "#b8a9ca",
                    fontSize: "12px",
                    fontWeight: "bold",
                    letterSpacing: "1px",
                  }}
                >
                  {card.title.toUpperCase()}
                </span>

                <div
                  style={{
                    background: `${card.color}20`,
                    color: card.color,
                    padding: "10px",
                    borderRadius: "11px",
                  }}
                >
                  <Icon size={21} />
                </div>
              </div>

              <h2
                style={{
                  fontSize: "30px",
                  color: "white",
                  margin: "13px 0 5px",
                }}
              >
                {card.value}
              </h2>

              <p
                style={{
                  color: "#a69ab9",
                  fontSize: "11px",
                  margin: 0,
                }}
              >
                {card.change}
              </p>

              <div
                style={{
                  display: "flex",
                  alignItems: "end",
                  gap: "7px",
                  height: "40px",
                  marginTop: "15px",
                }}
              >
                {card.bars.map((height, index) => (
                  <div
                    key={index}
                    style={{
                      flex: 1,
                      height: `${height}%`,
                      borderRadius: "4px 4px 0 0",
                      background: card.gradient,
                      opacity: 0.85,
                    }}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* MAIN CHART AND ACTIVITY */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0,1.8fr) minmax(250px,0.9fr)",
          gap: "20px",
          marginBottom: "22px",
        }}
      >
        {/* GROWTH CHART */}
        <div
          style={{
            background: "linear-gradient(145deg,#26123e,#1b0d30)",
            border: "1px solid #43275d",
            borderRadius: "17px",
            padding: "23px",
            minWidth: 0,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "10px",
            }}
          >
            <div>
              <h3 style={{ margin: 0, color: "white" }}>
                Intelligence Growth
              </h3>
              <p
                style={{
                  color: "#a69ab9",
                  fontSize: "11px",
                  marginTop: "7px",
                }}
              >
                Project activity and performance overview
              </p>
            </div>

            <span
              style={{
                background: "#7138a5",
                color: "white",
                borderRadius: "20px",
                padding: "7px 13px",
                fontSize: "11px",
                height: "fit-content",
              }}
            >
              Monthly
            </span>
          </div>

          <div style={{ width: "100%", height: "260px", marginTop: "20px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={growthData}>
                <defs>
                  <linearGradient id="purpleFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  stroke="#ffffff12"
                  strokeDasharray="4 5"
                  vertical={false}
                />

                <XAxis
                  dataKey="month"
                  stroke="#897b9e"
                  tick={{ fill: "#a69ab9", fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  stroke="#897b9e"
                  tick={{ fill: "#a69ab9", fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  contentStyle={{
                    background: "#241237",
                    border: "1px solid #7045a0",
                    borderRadius: "10px",
                    color: "white",
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="projects"
                  stroke="#b794ff"
                  strokeWidth={3}
                  fill="url(#purpleFill)"
                />

                <Area
                  type="monotone"
                  dataKey="activity"
                  stroke="#22d3ee"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  fill="transparent"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div
            style={{
              display: "flex",
              gap: "20px",
              flexWrap: "wrap",
              fontSize: "11px",
              color: "#b8a9ca",
            }}
          >
            <span>● Project Growth</span>
            <span style={{ color: "#22d3ee" }}>● Activity</span>
          </div>
        </div>

        {/* ACTIVITY PANEL */}
        <div
          style={{
            background: "linear-gradient(145deg,#26123e,#1b0d30)",
            border: "1px solid #43275d",
            borderRadius: "17px",
            padding: "22px",
            minWidth: 0,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "22px",
            }}
          >
            <h3 style={{ margin: 0, color: "white" }}>
              Neural Activity
            </h3>
            <Activity size={18} color="#a78bfa" />
          </div>

          {activityItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                style={{
                  display: "flex",
                  gap: "12px",
                  marginBottom: "23px",
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    background: `${item.color}20`,
                    color: item.color,
                    padding: "9px",
                    borderRadius: "9px",
                    flexShrink: 0,
                  }}
                >
                  <Icon size={17} />
                </div>

                <div style={{ minWidth: 0 }}>
                  <p
                    style={{
                      color: "#f1eaff",
                      fontSize: "12px",
                      fontWeight: "bold",
                      margin: "0 0 5px",
                    }}
                  >
                    {item.title}
                  </p>

                  <p
                    style={{
                      color: "#a69ab9",
                      fontSize: "10px",
                      margin: 0,
                      lineHeight: 1.5,
                    }}
                  >
                    {item.description}
                  </p>

                  <p
                    style={{
                      color: "#75658d",
                      fontSize: "9px",
                      margin: "5px 0 0",
                    }}
                  >
                    <Clock
                      size={10}
                      style={{ verticalAlign: "middle" }}
                    />{" "}
                    {item.time}
                  </p>
                </div>
              </div>
            );
          })}

          <div
            style={{
              border: "1px solid #51366c",
              borderRadius: "9px",
              padding: "10px",
              textAlign: "center",
              color: "#c4b5fd",
              fontSize: "10px",
              letterSpacing: "1px",
              marginTop: "10px",
            }}
          >
            SYSTEM STATUS: ONLINE
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0,1.5fr) minmax(230px,1fr)",
          gap: "20px",
        }}
      >
        {/* REVENUE CHART */}
        <div
          style={{
            background: "linear-gradient(145deg,#26123e,#1b0d30)",
            border: "1px solid #43275d",
            borderRadius: "17px",
            padding: "22px",
            minWidth: 0,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <h3 style={{ margin: 0, color: "white" }}>
                Revenue Analytics
              </h3>
              <p
                style={{
                  color: "#a69ab9",
                  fontSize: "11px",
                  marginTop: "7px",
                }}
              >
                Monthly revenue overview
              </p>
            </div>

            <Wallet color="#34d399" size={22} />
          </div>

          <div style={{ height: "190px", marginTop: "15px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid
                  stroke="#ffffff12"
                  strokeDasharray="4 5"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  stroke="#a69ab9"
                  tick={{ fill: "#a69ab9", fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis hide />
                <Tooltip
                  contentStyle={{
                    background: "#241237",
                    border: "1px solid #7045a0",
                    borderRadius: "10px",
                  }}
                />
                <Bar
                  dataKey="revenue"
                  fill="#34d399"
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* QUICK LAUNCH */}
        <div
          style={{
            background: "linear-gradient(135deg,#32145b,#17102d)",
            border: "1px solid #7045a0",
            borderRadius: "17px",
            padding: "23px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            minHeight: "220px",
            boxShadow: "0 0 25px #7c3aed20",
          }}
        >
          <div>
            <div
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "linear-gradient(135deg,#7c3aed,#22d3ee)",
                boxShadow: "0 0 20px #8b5cf6aa",
                marginBottom: "17px",
              }}
            >
              <Sparkles size={22} color="white" />
            </div>

            <h3 style={{ color: "white", margin: "0 0 8px" }}>
              VisionX Quick Launch
            </h3>

            <p
              style={{
                color: "#b8a9ca",
                fontSize: "11px",
                lineHeight: 1.7,
              }}
            >
              Manage your projects and explore your workspace from one place.
            </p>
          </div>

          <button
            onClick={() => navigate("/projects")}
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "9px",
              border: "none",
              borderRadius: "25px",
              padding: "12px",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
              background: "linear-gradient(100deg,#7c3aed,#22d3ee)",
              boxShadow: "0 0 18px #7c3aed55",
            }}
          >
            <Zap size={16} />
            Launch Workspace
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>

      {/* RECENT PROJECTS */}
      <div
        style={{
          background: "linear-gradient(145deg,#26123e,#1b0d30)",
          border: "1px solid #43275d",
          borderRadius: "17px",
          padding: "22px",
          marginTop: "22px",
          overflowX: "auto",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "18px",
          }}
        >
          <div>
            <h3 style={{ margin: 0, color: "white" }}>
              Recent Projects
            </h3>
            <p style={{ color: "#a69ab9", fontSize: "11px" }}>
              Your latest workspace activity
            </p>
          </div>

          <button
            onClick={() => navigate("/projects")}
            style={{
              background: "#43275d",
              color: "#d8b4fe",
              border: "1px solid #7045a0",
              borderRadius: "8px",
              padding: "8px 12px",
              cursor: "pointer",
              fontSize: "11px",
            }}
          >
            View All
          </button>
        </div>

        <table
          style={{
            width: "100%",
            minWidth: "450px",
            borderCollapse: "collapse",
            textAlign: "left",
          }}
        >
          <thead>
            <tr style={{ color: "#a69ab9", fontSize: "11px" }}>
              <th style={{ padding: "13px" }}>PROJECT NAME</th>
              <th style={{ padding: "13px" }}>STATUS</th>
              <th style={{ padding: "13px" }}>PROGRESS</th>
            </tr>
          </thead>

          <tbody>
            {recentProjects.length > 0 ? (
              recentProjects.map((project) => (
                <tr
                  key={project.id}
                  style={{
                    borderTop: "1px solid #ffffff12",
                    fontSize: "12px",
                  }}
                >
                  <td style={{ padding: "15px", color: "#f1eaff" }}>
                    <FolderKanban
                      size={15}
                      color="#a78bfa"
                      style={{ verticalAlign: "middle", marginRight: "9px" }}
                    />
                    {project.name}
                  </td>

                  <td style={{ padding: "15px" }}>
                    <span
                      style={{
                        color:
                          project.status === "Completed"
                            ? "#34d399"
                            : project.status === "Pending"
                            ? "#fbbf24"
                            : "#38bdf8",
                        background:
                          project.status === "Completed"
                            ? "#34d39918"
                            : project.status === "Pending"
                            ? "#fbbf2418"
                            : "#38bdf818",
                        padding: "6px 10px",
                        borderRadius: "20px",
                        fontSize: "10px",
                      }}
                    >
                      {project.status}
                    </span>
                  </td>

                  <td style={{ padding: "15px", color: "#d8b4fe" }}>
                    {project.progress}%
                    <div
                      style={{
                        width: "100px",
                        height: "5px",
                        background: "#ffffff18",
                        borderRadius: "10px",
                        marginTop: "7px",
                      }}
                    >
                      <div
                        style={{
                          width: `${project.progress}%`,
                          height: "5px",
                          borderRadius: "10px",
                          background: "linear-gradient(90deg,#7c3aed,#22d3ee)",
                        }}
                      />
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={3}
                  style={{
                    padding: "25px",
                    textAlign: "center",
                    color: "#a69ab9",
                  }}
                >
                  No projects yet. Create your first project!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p
        style={{
          textAlign: "center",
          color: "#75658d",
          fontSize: "10px",
          marginTop: "25px",
        }}
      >
        VISIONX © 2026 · INTELLIGENT WORKSPACE
      </p>
    </div>
  );
}

export default Dashboard;
