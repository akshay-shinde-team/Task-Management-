import { useState } from "react";
import {
    Plus,Pencil, Trash2
} from "lucide-react";

import { useTaskContext } from "../context/TaskContext";

import TaskForm from "../components/tasks/TaskForm";

function Tasks(){

    const {
        tasks,
        projects,
        dispatch
    } = useTaskContext();

    const [showForm, setShowForm] = useState(false);
    const[editingTask, setEditingTask] = useState(null);

    //Save Task
    const handleSave = (task) => {

        dispatch({
            type:editingTask ? "UPDATE_TASK"
            : "ADD_TASK",

            payload: task
        });

        setShowForm(false);
        setEditingTask(null);
    };

//Edit task

const handleEdit = (task) => {
setEditingTask(task);
setShowForm(true);
};

// Delete task

const handleDelete = (id) => {
    const confirmed = window.confirm(
        "Are you sure you want to delete this task?"
    );

    if(confirmed){
        dispatch({
            type: "DELETE_TASK",
            payload:id
        });
    }
};
    return(
    <div className="tasks-page">
        <div className="tasks-heading">
            <div>
                <h1>Task</h1>
                <p>Manage all your tasks in one place.</p>
            </div>

            <button onClick={() => {
                setEditingTask(null);
                setShowForm(true);
            }} >
                <Plus size={18} /> 
                Create Task
            </button>
        </div>
            {showForm && (
                <TaskForm
                key={editingTask?.id ?? "new-task"}
                projects={projects}
                initialTasks={editingTask}
                onSave={handleSave}
                onCancel={() => {
                    setShowForm(false);
                    setEditingTask(null);
                }}
                />

            )}


            <div className="tasks-table">
                <div className="tasks-table-header">
                    <span>Task</span>
                    <span>Priority</span>
                    <span>Status</span>
                    <span>Due Date</span>
                    <span>Actions</span>
                </div>

                {tasks.length === 0 ? (
                 
                 <p className="empty-state">
                    No tasks available. Create your first task!
                 </p>
                ): (
                    tasks.map(task => {
                        const project = projects.find(
                            p => p.id === task.projectId
                        );

                        return(
                            <div
                            className="tasks-table-row"
                            key={task.id}
                            >

                                <div>
                                    <strong>{task.title}</strong>
                                    <small>{project?.name ?? "Unknown project" }</small>
                                    </div>

                                    <span className={`priority priority-${task.priority}`}>
                                        {task.priority}
                                    </span>
                                    
                                    <span className={`status status-${task.status}`}>
                                        {task.status}
                                    </span>

                                    <span>{task.dueDate  || "No date"}</span>

                                    <div className="task-actions">

                                        <button 
                                        onClick={() => handleEdit(task)}
                                        arial-label="Edit task"
                                        >
                                            <Pencil size={17}/>
                                        </button>

                                        <button 
                                        onClick={() => handleDelete(task.id)}
                                        aria-label="Delete task"
                                        >

                                            <Trash2 size={17}/>
                                        </button>
                                        </div>
                                        </div>

                        );
                    }) 
                )}
            </div>

    </div>
);
}
export default Tasks;