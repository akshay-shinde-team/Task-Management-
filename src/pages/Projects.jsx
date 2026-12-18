import { useState } from "react";

import {
  Plus,
  Pencil,
  Trash2,
  FolderKanban
} from "lucide-react";

import {
  useTaskContext
} from "../context/TaskContext";

import ProjectForm from "../components/projects/ProjectForm";

function Projects() {

  const {
    projects,
    tasks,
    dispatch
  } = useTaskContext();

  const [showForm, setShowForm] = useState(false);

  const [editingProject, setEditingProject] = useState(null);


  // CREATE OR UPDATE PROJECT

  const handleSave = (values) => {

    if (editingProject) {

      dispatch({
        type: "UPDATE_PROJECT",
        payload: {
          ...editingProject,
          ...values
        }
      });

    } else {

      const newId = Math.max(
        0,
        ...projects.map(project => project.id)
      ) + 1;

      const newProject = {
        id: newId,
        ...values,
        createdAt: new Date().toISOString()
      };

      dispatch({
        type: "ADD_PROJECT",
        payload: newProject
      });

    }

    setShowForm(false);
    setEditingProject(null);

  };


  // EDIT PROJECT

  const handleEdit = (project) => {

    setEditingProject(project);
    setShowForm(true);

  };


  // DELETE PROJECT

  const handleDelete = (project) => {

    const projectTasks = tasks.filter(
      task => task.projectId === project.id
    );

    const confirmed = window.confirm(
      `Delete "${project.name}" and its ${projectTasks.length} associated tasks?`
    );

    if (!confirmed) return;

    dispatch({
      type: "DELETE_PROJECT",
      payload: project.id
    });

  };


  return (

    <div className="projects-page">

      <div className="projects-heading">

        <div>
          <h1>Projects</h1>
          <p>Organize and manage your projects.</p>
        </div>

        <button
          onClick={() => {
            setEditingProject(null);
            setShowForm(true);
          }}
        >
          <Plus size={18} />
          Create Project
        </button>

      </div>


      {showForm && (

        <ProjectForm
          key={editingProject?.id ?? "new-project"}
          initialProject={editingProject}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false);
            setEditingProject(null);
          }}
        />

      )}


      <div className="project-grid">

        {projects.length === 0 ? (

          <div className="empty-state">
            No projects available. Create your first project!
          </div>

        ) : (

          projects.map(project => {

            const projectTasks = tasks.filter(
              task => task.projectId === project.id
            );

            const completedTasks = projectTasks.filter(
              task => task.status === "completed"
            );

            const progress = projectTasks.length
              ? Math.round(
                  completedTasks.length /
                  projectTasks.length * 100
                )
              : 0;


            return (

              <div
                className="project-card"
                key={project.id}
              >

                <div className="project-card-heading">

                  <div className="project-icon">
                    <FolderKanban size={22} />
                  </div>

                  <div className="project-actions">

                    <button
                      onClick={() => handleEdit(project)}
                      aria-label="Edit project"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      onClick={() => handleDelete(project)}
                      aria-label="Delete project"
                    >
                      <Trash2 size={17} />
                    </button>

                  </div>

                </div>


                <h3>{project.name}</h3>

                <p>
                  {project.description || "No description provided"}
                </p>


                <div className="project-stats">

                  <span>
                    {projectTasks.length} Tasks
                  </span>

                  <span>
                    {completedTasks.length} Completed
                  </span>

                </div>


                <div className="project-progress-track">

                  <div
                    className="project-progress-fill"
                    style={{
                      width: `${progress}%`
                    }}
                  />

                </div>

                <small>{progress}% completed</small>

              </div>

            );

          })

        )}

      </div>

    </div>

  );

}

export default Projects;