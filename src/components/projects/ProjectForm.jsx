import { useState } from "react";

function ProjectForm({
initialProject,
onSave,
onCancel
}){
 

    const[form, setForm] = useState(() => ({
        name: initialProject?.name || "",
        description: initialProject?.description || ""
    }));

    const handleChange = (e) =>{
        const{name,value} = e.target;

        setForm(previous => ({
            ...previous,
            [name]:value
        }));
    };

    const handleSubmit = (e) =>{

        e.preventDefault();
        if(!form.name.trim()){
            return;
        }

        onSave({
            name: form.name.trim(),
            description:form.description.trim()
        });
    };

    return(
        <form 
        className="project-form"
        onSubmit={handleSubmit}
        >
            <h2>{
                initialProject ? "Edit Project" :
                "Create New Project"
                }</h2>

                <label>Project Name</label>

                <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter project name"
                required
                maxLength={80}
                />

                <label>Description</label>
                <textarea
                name="description"
                value={form.description}
                onChange={handleChange} 
                placeholder="Describe your project"
                rows={4}
                maxLength={500}
                />

                <div className="form-actions">

                    <button type="submit">
                        {initialProject ? "Update Project":
                         "Create Project"}
                    </button>

                    <button
                    type="button"
                    onClick={onCancel}>
                        Cancel
                    </button>
                </div>
        </form>
    )
}

export default ProjectForm;