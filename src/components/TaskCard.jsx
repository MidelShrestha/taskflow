
import { useState } from "react";

function TaskCard({ task, onDelete, onEdit, onStatusChange }) {

  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    title: task.title,
    description: task.description,
    priority: task.priority,
    status: task.status
  });

  function handleChange(e) {

    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));

  }

  function handleSave(e) {

    e.preventDefault();

    if (!formData.title.trim()) {
      return;
    }

    onEdit(task.id, formData);

    setIsEditing(false);

  }

  if (isEditing) {

    return (
      <form onSubmit={handleSave}>

        <h3>Edit Task</h3>

        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
        />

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
          <option value="To do">To do</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>

        <button type="submit">
          Save Changes
        </button>

        <button
          type="button"
          onClick={() => {
            setFormData({
              title: task.title,
              description: task.description,
              priority: task.priority,
              status: task.status
            });
            setIsEditing(false);
          }}
        >
          Cancel
        </button>

      </form>
    );

  }

  return (
    <div className="task-card">

      <h3>{task.title}</h3>

      <p>{task.description}</p>

      <p>Priority: {task.priority}</p>

      <div>
  <label>Change Status:</label>

  <select
    value={task.status}
    onChange={(e) =>
      onStatusChange(task.id, e.target.value)
    }
  >
    <option value="To do">To do</option>
    <option value="In Progress">In Progress</option>
    <option value="Done">Done</option>
  </select>

</div>

      <button onClick={() => setIsEditing(true)}>
        Edit
      </button>

      <button onClick={() => onDelete(task.id)}>
        Delete
      </button>

    </div>
  );

}

export default TaskCard;
