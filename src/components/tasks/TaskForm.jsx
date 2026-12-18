import { useState } from "react";

function TaskForm({projects, initialTasks, onSave, onCancel}){

    const [form, setForm] = useState(() => ({
        title:initialTasks?.title || "",
        projectId: String(
            initialTasks?.projectId ?? projects[0]?.id ?? ""
        ),
        priority: initialTasks?.priority || "medium",
        status: initialTasks?.status || "todo",
        dueDate: initialTasks?.dueDate || ""
    }));

    const handleChange = (e) => {

        const{name,value} = e.target;

        setForm(previous => ({
            ...previous,
            [name]:value
        }));
    }
    const handleSubmit = (e) => {
        e.preventDefault();

        if(!form.title.trim()){
            return;
        }

        if(!form.projectId){
            return;
        }

        const task = {
            id: initialTasks?.id ?? crypto.randomUUID(),
            ...form,

            title: form.title.trim(),
            projectId: Number(form.projectId),

            createdAt:
            initialTasks?.createdAt ?? 
            new Date().toISOString().slice(0,10)
        
        };
        onSave(task);
    };

    return(
        <form
        className="task-form"
        onSubmit={handleSubmit}
        >

        <h2>
            {initialTasks ? "EditTask" : "Create New Task"}
        </h2>

        <label>Task Title</label>

        <input
        type="text"
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Enter task title"
        required
        />

        <label>Project</label>

        <select
        name="projectId"
        value={form.projectId}
        onChange={handleChange}
        required
        
        >
            {projects.map(project => (
                <option
                key={project.id}
                value={project.id}
                >
                    {project.name}
                </option>
            ))}


        </select>


        <label>Priority</label>

        <select 
        name="priority"
        value={form.priority}
        onChange={handleChange}
        >

            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
        </select>
          <label>Status</label>

      <select
        name="status"
        value={form.status}
        onChange={handleChange}
      >
        <option value="todo">To Do</option>
        <option value="in-progress">In Progress</option>
        <option value="review">Review</option>
        <option value="completed">Completed</option>
      </select>

      <label>Due Date</label>

      <input
        type="date"
        name="dueDate"
        value={form.dueDate}
        onChange={handleChange}
        required
      />

      <div className="form-actions">

        <button type="submit">
          {initialTasks ? "Update Task" : "Create Task"}
        </button>

        <button
          type="button"
          onClick={onCancel}
        >
          Cancel
        </button>

      </div>
        </form>
    )


}

export default TaskForm;