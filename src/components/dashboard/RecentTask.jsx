import {format, parseISO } from "date-fns";

function RecentTask({tasks, projects}){

    const recentTasks = [...tasks]
    .sort(
        (a,b) =>
            new Date(b.createdAt) - new Date(a.createdAt)
    )
    .slice(0,5);

    return(
        <div className="recent-tasks">
            <h3>Recent Tasks</h3>
            <div className="task-list">
                {recentTasks.map((task) => {
                    const project = projects.find(
                        (p) => p.id === task.projectId
                    );

                    return(
                        <div className="task-row" key={task.id}>
                            <div>
                                <strong>
                                    {task.title}
                                </strong>
                                <small>{project?.name ?? "Unknown project"}</small>
                                </div>

                                <span className={`status status-${task.status}`}>
                                {task.status}
                                </span>
                                <span>
                                    {format(parseISO(task.dueDate), "dd MM")}
                                </span>
                            </div>
                    );
                })}
            </div>
        </div>
    );
}
export default RecentTask;