
import { useEffect, useState } from "react";
import { FolderKanban, Plus, Trash2 } from "lucide-react";

interface Project {
  id: number;
  name: string;
  status: string;
  progress: number;
}

function Projects() {
  const [projects, setProjects] = useState<Project[]>(() => {
    const savedProjects = localStorage.getItem("visionx-projects");

    if (savedProjects) {
      try {
        return JSON.parse(savedProjects) as Project[];
      } catch {
        return [
          { id: 1, name: "VisionX Website", status: "Completed", progress: 100 },
          { id: 2, name: "AI Analytics", status: "In Progress", progress: 65 },
          { id: 3, name: "Mobile App", status: "Pending", progress: 20 },
          { id: 4, name: "Cloud Dashboard", status: "In Progress", progress: 45 },
        ];
      }
    }

    return [
      { id: 1, name: "VisionX Website", status: "Completed", progress: 100 },
      { id: 2, name: "AI Analytics", status: "In Progress", progress: 65 },
      { id: 3, name: "Mobile App", status: "Pending", progress: 20 },
      { id: 4, name: "Cloud Dashboard", status: "In Progress", progress: 45 },
    ];
  });

  const [newProject, setNewProject] = useState<string>("");

  useEffect(() => {
    localStorage.setItem("visionx-projects", JSON.stringify(projects));
  }, [projects]);

  const addProject = () => {
    if (newProject.trim() === "") {
      alert("Please enter a project name");
      return;
    }

    const project: Project = {
      id: Date.now(),
      name: newProject.trim(),
      status: "Pending",
      progress: 0,
    };

    setProjects((previous: Project[]) => [...previous, project]);
    setNewProject("");
  };

  const deleteProject = (id: number) => {
    setProjects((previous: Project[]) =>
      previous.filter((project: Project) => project.id !== id)
    );
  };

  return (
    <div style={{
      padding: "30px",
      background: "#f8fafc",
      minHeight: "100vh",
    }}>
      <h1>My Projects</h1>

      <p style={{ color: "#64748b" }}>
        Manage all your projects here
      </p>

      <div style={{
        display: "flex",
        gap: "10px",
        marginTop: "20px",
        flexWrap: "wrap",
      }}>
        <input
          type="text"
          placeholder="Enter new project name"
          value={newProject}
          onChange={(e) => setNewProject(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addProject();
          }}
          style={{
            padding: "12px",
            border: "1px solid #cbd5e1",
            borderRadius: "8px",
            width: "250px",
          }}
        />

        <button
          onClick={addProject}
          style={{
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "12px 20px",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            cursor: "pointer",
          }}
        >
          <Plus size={18} /> Add Project
        </button>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: "20px",
        marginTop: "30px",
      }}>
        {projects.map((project: Project) => (
          <div
            key={project.id}
            style={{
              background: "white",
              padding: "25px",
              borderRadius: "14px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.06)",
            }}
          >
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}>
              <FolderKanban size={30} color="#2563eb" />

              <button
                onClick={() => deleteProject(project.id)}
                title="Delete Project"
                style={{
                  border: "none",
                  background: "#fee2e2",
                  color: "#dc2626",
                  padding: "8px",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                <Trash2 size={18} />
              </button>
            </div>

            <h3>{project.name}</h3>

            <p style={{
              color:
                project.status === "Completed"
                  ? "#16a34a"
                  : project.status === "Pending"
                  ? "#d97706"
                  : "#2563eb",
            }}>
              {project.status}
            </p>

            <div style={{
              background: "#e5e7eb",
              height: "8px",
              borderRadius: "10px",
            }}>
              <div style={{
                width: `${project.progress}%`,
                height: "8px",
                background: "#2563eb",
                borderRadius: "10px",
              }} />
            </div>

            <p>{project.progress}% Complete</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
