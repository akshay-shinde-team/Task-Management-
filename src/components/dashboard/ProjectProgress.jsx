function ProjectProgress({projects, tasks}){

    return(
        <div className="project-progress">
            <h3>
                Project Progress
            </h3>

            {projects.map((project) => {
                
                const projectTasks = tasks.filter(
                    (task) => task.projectId === project.id
                );

                const completedTasks = projectTasks.filter(
                (tasks) => task.status === "completed"
                );

                const progress = projectTasks.length ? Math.round(
                    (completedTasks.length / projectTasks.length) * 100
                ) : 0;

                return (
                    <div className="project-item" key={project.id}>
                        <div className="project-heading">
                            <span>{project.name}</span>
                            <span>{progress}%</span>
                            </div>
                            <div className="progress-track">
                                    <div className="progress-fill"
                                    style={{width: `${progress}%`}}
                                    />
                                </div>

                                <small>
                                    {completedTasks.length} of {projectTasks.length} tasks completed
                                </small>
                        </div>
                );
            })}
        </div>
    );
}
export default ProjectProgress;