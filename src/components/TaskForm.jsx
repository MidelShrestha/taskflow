
import { useState } from "react";

function TaskForm({ onAddTask }) {

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        priority: "Medium",
        status: "Todo"
    });

    // Handle input changes
    function handleChange(e) {
        const { name, value } = e.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    }

    // Handle form submission
    function handleSubmit(e) {
        e.preventDefault();

        if (!formData.title.trim()) {
            return;
        }

        onAddTask({
            ...formData,
            title: formData.title.trim()
        });

        // Reset form
        setFormData({
            title: "",
            description: "",
            priority: "Medium",
            status: "Todo"
        });
    }

    return (
        <form className="task-form" onSubmit={handleSubmit}>

            <h2>Add New Task</h2>

            <div className="task-form-fields">

                <input
                    type="text"
                    name="title"
                    placeholder="Task title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="description"
                    placeholder="Task description"
                    value={formData.description}
                    onChange={handleChange}
                />

                <div className="task-form-options">

                    <select
                        name="priority"
                        value={formData.priority}
                        onChange={handleChange}
                    >
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                    </select>

                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                    >
                        <option value="Todo">Todo</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Done">Done</option>
                    </select>

                </div>

                <div className="task-form-actions">
                    <button type="submit">
                        + Add Task
                    </button>
                </div>

            </div>

        </form>
    );
}

export default TaskForm;
