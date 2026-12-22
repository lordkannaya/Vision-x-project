
import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  FolderKanban,
  Plus,
  Trash2,
  Search,
  Clock,
  CheckCircle,
  Activity,
  X,
  TrendingUp,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

interface Project {
  id: number;
  name: string;
  status: string;
  progress: number;
}

const initialProjects: Project[] = [
  { id: 1, name: "VisionX Website", status: "Completed", progress: 100 },
  { id: 2, name: "AI Analytics", status: "In Progress", progress: 65 },
  { id: 3, name: "Mobile App", status: "Pending", progress: 20 },
  { id: 4, name: "Cloud Dashboard", status: "In Progress", progress: 45 },
];

function Projects() {
  const [projects, setProjects] = useState<Project[]>(() => {
    try {
      const saved = localStorage.getItem("visionx-projects");
      return saved ? (JSON.parse(saved) as Project[]) : initialProjects;
    } catch {
      return initialProjects;
    }
  });

  const [newProject, setNewProject] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    localStorage.setItem("visionx-projects", JSON.stringify(projects));
  }, [projects]);

  const addProject = () => {
    if (!newProject.trim()) {
      alert("Please enter a project name.");
      return;
    }

    const project: Project = {
      id: Date.now(),
      name: newProject.trim(),
      status: "Pending",
      progress: 0,
    };

    setProjects((previous) => [...previous, project]);
    setNewProject("");
    setShowForm(false);
  };

  const deleteProject = (id: number) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      setProjects((previous) =>
        previous.filter((project) => project.id !== id)
      );
    }
  };

  const updateProgress = (id: number, progress: number) => {
    setProjects((previous) =>
      previous.map((project) => {
        if (project.id !== id) return project;

        return {
          ...project,
          progress,
          status:
            progress === 100
              ? "Completed"
              : progress === 0
                ? "Pending"
                : "In Progress",
        };
      })
    );
  };

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || project.status === filter;

    return matchesSearch && matchesFilter;
  });

  const completed = projects.filter(
    (project) => project.status === "Completed"
  ).length;

  const inProgress = projects.filter(
    (project) => project.status === "In Progress"
  ).length;

  const pending = projects.filter(
    (project) => project.status === "Pending"
  ).length;

  const averageProgress =
    projects.length > 0
      ? Math.round(
          projects.reduce((total, project) => total + project.progress, 0) /
            projects.length
        )
      : 0;

  const stats = [
    {
      title: "Total Projects",
      value: projects.length,
      icon: <FolderKanban size={23} />,
      color: "var(--vx-accent)",
      bg: "rgba(185,140,96,0.15)",
    },
    {
      title: "Completed",
      value: completed,
      icon: <CheckCircle size={23} />,
      color: "var(--vx-success)",
      bg: "rgba(145,169,155,0.12)",
    },
    {
      title: "In Progress",
      value: inProgress,
      icon: <Activity size={23} />,
      color: "var(--vx-secondary)",
      bg: "rgba(56,189,248,0.12)",
    },
    {
      title: "Pending",
      value: pending,
      icon: <Clock size={23} />,
      color: "#c8a265",
      bg: "rgba(251,191,36,0.12)",
    },
  ];

  return (
    <div style={pageStyle}>
      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={headerStyle}
      >
        <div>
          <p style={eyebrowStyle}>VISIONX WORKSPACE</p>

          <h1 style={headingStyle}>
            My <span className="gradient-text">Projects</span>
          </h1>

          <p style={descriptionStyle}>
            Manage and track all your projects in one place.
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setShowForm(!showForm)}
          style={primaryButton}
        >
          <Plus size={18} />
          New Project
        </motion.button>
      </motion.div>

      {/* PROJECT CREATION */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            style={{ overflow: "hidden" }}
          >
            <div style={formCard}>
              <div style={formHeader}>
                <div>
                  <div style={formTitleRow}>
                    <Sparkles size={20} color="var(--vx-accent)" />
                    <h3 style={{ margin: 0 }}>Create New Project</h3>
                  </div>
                  <p style={descriptionStyle}>
                    Add a new project to your workspace.
                  </p>
                </div>

                <button
                  onClick={() => setShowForm(false)}
                  style={closeButton}
                  title="Close"
                >
                  <X size={19} />
                </button>
              </div>

              <div style={formRow}>
                <input
                  type="text"
                  placeholder="Enter your project name..."
                  value={newProject}
                  onChange={(e) => setNewProject(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") addProject();
                  }}
                  style={inputStyle}
                  autoFocus
                />

                <button onClick={addProject} style={primaryButton}>
                  <Plus size={17} />
                  Create Project
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* STATISTICS */}
      <div style={statsGrid}>
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.45 }}
            whileHover={{ y: -6, scale: 1.015 }}
            style={statCard}
          >
            <div style={statTop}>
              <span style={statLabel}>{stat.title}</span>

              <div
                style={{
                  ...statIcon,
                  background: stat.bg,
                  color: stat.color,
                }}
              >
                {stat.icon}
              </div>
            </div>

            <motion.h2
              key={stat.value}
              initial={{ opacity: 0.4, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              style={statValue}
            >
              {stat.value}
            </motion.h2>

            <div style={statFooter}>
              <span style={{ color: stat.color }}>
                <ArrowUpRight size={14} />
              </span>
              <span style={mutedText}>Workspace statistics</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* OVERALL PROGRESS */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        style={overviewCard}
      >
        <div style={overviewTop}>
          <div>
            <h3 style={sectionTitle}>Overall Project Progress</h3>
            <p style={descriptionStyle}>
              Average completion across all projects.
            </p>
          </div>

          <div style={averageValue}>{averageProgress}%</div>
        </div>

        <div style={overallTrack}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${averageProgress}%` }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            style={overallBar}
          />
        </div>
      </motion.div>

      {/* SEARCH AND FILTER */}
      <div style={toolbar}>
        <div style={searchBox}>
          <Search size={18} color="var(--vx-accent)" />

          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={searchInput}
          />

          {search && (
            <button
              onClick={() => setSearch("")}
              style={clearButton}
              title="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={selectStyle}
        >
          <option value="All">All Projects</option>
          <option value="Completed">Completed</option>
          <option value="In Progress">In Progress</option>
          <option value="Pending">Pending</option>
        </select>
      </div>

      {/* PROJECT LIST HEADER */}
      <div style={listHeader}>
        <div>
          <h2 style={sectionTitle}>Your Projects</h2>
          <p style={descriptionStyle}>
            {filteredProjects.length} project(s) found
          </p>
        </div>
      </div>

      {/* PROJECT CARDS */}
      <motion.div layout style={projectsGrid}>
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => {
            const statusColor =
              project.status === "Completed"
                ? "var(--vx-success)"
                : project.status === "Pending"
                  ? "#c8a265"
                  : "var(--vx-secondary)";

            return (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: -15 }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.04,
                }}
                whileHover={{ y: -6 }}
                style={projectCard}
              >
                <div style={projectTop}>
                  <div style={projectIcon}>
                    <FolderKanban size={24} color="var(--vx-accent)" />
                  </div>

                  <button
                    onClick={() => deleteProject(project.id)}
                    title="Delete Project"
                    style={deleteButton}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <h3 style={projectName}>{project.name}</h3>

                <span
                  style={{
                    ...statusBadge,
                    color: statusColor,
                    background: `${statusColor}18`,
                    border: `1px solid ${statusColor}45`,
                  }}
                >
                  <span
                    style={{
                      ...statusDot,
                      background: statusColor,
                    }}
                  />
                  {project.status}
                </span>

                <div style={progressHeader}>
                  <span>Project Progress</span>
                  <strong style={{ color: "var(--vx-text)" }}>
                    {project.progress}%
                  </strong>
                </div>

                <div style={progressTrack}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${project.progress}%` }}
                    transition={{ duration: 0.7 }}
                    style={{
                      ...progressBar,
                      background:
                        project.status === "Completed"
                          ? "#829b82"
                          : "var(--vx-brand-fill)",
                    }}
                  />
                </div>

                <div style={updateSection}>
                  <div style={updateLabel}>
                    <span>Update Progress</span>
                    <span>{project.progress}/100</span>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={project.progress}
                    onChange={(e) =>
                      updateProgress(
                        project.id,
                        Number(e.target.value)
                      )
                    }
                    style={rangeInput}
                  />
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* EMPTY STATE */}
      {filteredProjects.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          style={emptyState}
        >
          <FolderKanban size={48} color="var(--vx-accent)" />

          <h3 style={{ color: "var(--vx-text)", marginTop: "15px" }}>
            No Projects Found
          </h3>

          <p style={descriptionStyle}>
            Try another search or create a new project.
          </p>

          <button
            onClick={() => {
              setSearch("");
              setFilter("All");
            }}
            style={{ ...primaryButton, marginTop: "20px" }}
          >
            Clear Filters
          </button>
        </motion.div>
      )}

      {/* FOOTER */}
      <div style={footerStyle}>
        <TrendingUp size={17} color="var(--vx-success)" />
        <span>
          Your project changes are saved automatically in this browser.
        </span>
      </div>
    </div>
  );
}

// STYLES

const pageStyle: CSSProperties = {
  minHeight: "100vh",
  padding: "30px",
  color: "var(--vx-text)",
  background: "transparent",
};

const headerStyle: CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "18px",
};

const eyebrowStyle: CSSProperties = {
  color: "var(--vx-accent)",
  fontSize: "11px",
  letterSpacing: "2px",
  fontWeight: 800,
};

const headingStyle: CSSProperties = {
  fontSize: "clamp(25px,4vw,32px)",
  margin: "10px 0",
  fontWeight: 800,
};

const descriptionStyle: CSSProperties = {
  color: "var(--vx-muted)",
  fontSize: "12px",
  marginTop: "7px",
};

const primaryButton: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
  padding: "12px 18px",
  border: "none",
  borderRadius: "10px",
  background: "var(--vx-brand-button)",
  color: "var(--vx-text)",
  fontWeight: 700,
  fontSize: "13px",
  cursor: "pointer",
  boxShadow: "0 5px 20px rgba(185,140,96,0.2)",
};

const formCard: CSSProperties = {
  marginTop: "24px",
  padding: "23px",
  background: "var(--vx-surface-raised)",
  border: "1px solid var(--vx-border-strong)",
  borderRadius: "16px",
};

const formHeader: CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const formTitleRow: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
};

const formRow: CSSProperties = {
  display: "flex",
  gap: "12px",
  flexWrap: "wrap",
  marginTop: "20px",
};

const closeButton: CSSProperties = {
  background: "transparent",
  color: "var(--vx-muted)",
  border: "none",
  cursor: "pointer",
};

const inputStyle: CSSProperties = {
  flex: 1,
  minWidth: "200px",
  padding: "13px",
  background: "var(--vx-page-bg)",
  border: "1px solid var(--vx-border-strong)",
  borderRadius: "9px",
  color: "var(--vx-text)",
  outline: "none",
};

const statsGrid: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))",
  gap: "18px",
  marginTop: "30px",
};

const statCard: CSSProperties = {
  background: "var(--vx-surface-raised)",
  border: "1px solid rgba(185,140,96,0.2)",
  borderRadius: "16px",
  padding: "22px",
  minWidth: 0,
};

const statTop: CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const statLabel: CSSProperties = {
  color: "var(--vx-muted)",
  fontSize: "13px",
};

const statIcon: CSSProperties = {
  width: "44px",
  height: "44px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "12px",
};

const statValue: CSSProperties = {
  fontSize: "29px",
  fontWeight: 800,
  margin: "16px 0 12px",
};

const statFooter: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "5px",
};

const mutedText: CSSProperties = {
  color: "var(--vx-subtle)",
  fontSize: "11px",
};

const overviewCard: CSSProperties = {
  marginTop: "22px",
  padding: "23px",
  background: "var(--vx-surface-raised)",
  border: "1px solid var(--vx-surface-hover)",
  borderRadius: "16px",
};

const overviewTop: CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "15px",
};

const sectionTitle: CSSProperties = {
  fontSize: "17px",
  fontWeight: 700,
  margin: 0,
};

const averageValue: CSSProperties = {
  fontSize: "25px",
  fontWeight: 800,
  color: "var(--vx-accent)",
};

const overallTrack: CSSProperties = {
  width: "100%",
  height: "10px",
  background: "var(--vx-surface-hover)",
  borderRadius: "20px",
  marginTop: "22px",
  overflow: "hidden",
};

const overallBar: CSSProperties = {
  height: "100%",
  borderRadius: "20px",
  background: "var(--vx-brand-fill)",
};

const toolbar: CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "15px",
  flexWrap: "wrap",
  marginTop: "32px",
};

const searchBox: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  background: "var(--vx-surface-raised)",
  border: "1px solid var(--vx-surface-hover)",
  borderRadius: "10px",
  padding: "0 14px",
  flex: 1,
  minWidth: "200px",
  maxWidth: "420px",
};

const searchInput: CSSProperties = {
  flex: 1,
  minWidth: 0,
  padding: "13px 0",
  background: "transparent",
  border: "none",
  color: "var(--vx-text)",
  outline: "none",
  fontSize: "13px",
};

const clearButton: CSSProperties = {
  background: "transparent",
  color: "var(--vx-muted)",
  border: "none",
  cursor: "pointer",
};

const selectStyle: CSSProperties = {
  padding: "13px 16px",
  background: "var(--vx-surface-raised)",
  color: "var(--vx-text)",
  border: "1px solid var(--vx-surface-hover)",
  borderRadius: "10px",
  outline: "none",
  cursor: "pointer",
};

const listHeader: CSSProperties = {
  marginTop: "30px",
  marginBottom: "18px",
};

const projectsGrid: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))",
  gap: "20px",
};

const projectCard: CSSProperties = {
  background: "var(--vx-surface-raised)",
  border: "1px solid var(--vx-surface-hover)",
  borderRadius: "17px",
  padding: "22px",
  minWidth: 0,
  boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
};

const projectTop: CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const projectIcon: CSSProperties = {
  width: "48px",
  height: "48px",
  borderRadius: "13px",
  background: "rgba(185,140,96,0.15)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const deleteButton: CSSProperties = {
  border: "1px solid rgba(244,63,94,0.25)",
  background: "rgba(244,63,94,0.1)",
  color: "var(--vx-danger)",
  padding: "9px",
  borderRadius: "9px",
  cursor: "pointer",
};

const projectName: CSSProperties = {
  fontSize: "17px",
  fontWeight: 700,
  margin: "20px 0 12px",
  overflowWrap: "anywhere",
};

const statusBadge: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "7px",
  padding: "6px 11px",
  borderRadius: "20px",
  fontSize: "11px",
  fontWeight: 600,
};

const statusDot: CSSProperties = {
  width: "6px",
  height: "6px",
  borderRadius: "50%",
};

const progressHeader: CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  marginTop: "25px",
  marginBottom: "10px",
  fontSize: "12px",
  color: "var(--vx-muted)",
};

const progressTrack: CSSProperties = {
  height: "8px",
  background: "var(--vx-surface-hover)",
  borderRadius: "10px",
  overflow: "hidden",
};

const progressBar: CSSProperties = {
  height: "100%",
  borderRadius: "10px",
};

const updateSection: CSSProperties = {
  marginTop: "20px",
  paddingTop: "15px",
  borderTop: "1px solid var(--vx-surface-hover)",
};

const updateLabel: CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  color: "var(--vx-muted)",
  fontSize: "11px",
};

const rangeInput: CSSProperties = {
  width: "100%",
  marginTop: "12px",
  accentColor: "var(--vx-brand-fill)",
  cursor: "pointer",
};

const emptyState: CSSProperties = {
  textAlign: "center",
  padding: "55px 20px",
  background: "var(--vx-surface-raised)",
  border: "1px solid var(--vx-surface-hover)",
  borderRadius: "16px",
  marginTop: "22px",
};

const footerStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  marginTop: "25px",
  padding: "17px",
  background: "var(--vx-surface-raised)",
  border: "1px solid var(--vx-surface-hover)",
  borderRadius: "12px",
  color: "var(--vx-muted)",
  fontSize: "12px",
};

export default Projects;
