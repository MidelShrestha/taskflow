
import { useState, useEffect } from "react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import ProjectSelector from "../components/ProjectSelector";

import "./Dashboard.css";

function Dashboard() {

  // Store tasks
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem("tasks");

      if (savedTasks) {
        const parsedTasks = JSON.parse(savedTasks);

        if (Array.isArray(parsedTasks)) {
          return parsedTasks.map((task) => ({
            ...task,
            projectId: task.projectId || "project-1"
          }));
        }
      }
    } catch (error) {
      console.error("Error loading tasks:", error);
    }

    return [
      {
        id: 1,
        title: "Design Homepage",
        description: "Create homepage design.",
        priority: "High",
        status: "Todo",
        projectId: "project-1"
      },
      {
        id: 2,
        title: "Develop Contact Page",
        description: "Build contact page.",
        priority: "Medium",
        status: "Todo",
        projectId: "project-1"
      },
      {
        id: 3,
        title: "Fix Mobile Layout",
        description: "Make website responsive.",
        priority: "High",
        status: "Done",
        projectId: "project-2"
      }
    ];
  });


  // Store projects
  const [projects, setProjects] = useState(() => {
    try {
      const savedProjects = localStorage.getItem("projects");

      if (savedProjects) {
        const parsedProjects = JSON.parse(savedProjects);

        if (Array.isArray(parsedProjects)) {
          return parsedProjects;
        }
      }
    } catch (error) {
      console.error("Error loading projects:", error);
    }

    return [
      {
        id: "project-1",
        name: "Website Development"
      },
      {
        id: "project-2",
        name: "UI Design"
      },
      {
        id: "project-3",
        name: "E-commerce Website"
      }
    ];
  });


  // Selected project
  const [selectedProjectId, setSelectedProjectId] = useState(
    "project-1"
  );


  // Search and filter states
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  // Handle project selection
function handleProjectChange(projectId) {

  // Update selected project
  setSelectedProjectId(projectId);

  // Reset search and filters
  setSearch("");
  setStatusFilter("All");
  setPriorityFilter("All");

}


  // Add task
  function addTask(formData) {
    const task = {
      id: Date.now(),
      ...formData,
      projectId: selectedProjectId
    };

    setTasks((prevTasks) => [...prevTasks, task]);
  }


  // Delete task
  function deleteTask(id) {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );
  }


  // Update task
  function updateTask(id, updatedData) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, ...updatedData }
          : task
      )
    );
  }


  // Change task status
  function changeStatus(id, newStatus) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, status: newStatus }
          : task
      )
    );
  }


  // Save tasks
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);


  // Save projects
  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);


  // Filter tasks by project, search, status and priority
  const filteredTasks = tasks.filter((task) => {

    const matchesProject =
      task.projectId === selectedProjectId;

    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      task.status === statusFilter;

    const matchesPriority =
      priorityFilter === "All" ||
      task.priority === priorityFilter;

    return (
      matchesProject &&
      matchesSearch &&
      matchesStatus &&
      matchesPriority
    );
  });


  return (
    <div className="dashboard-layout">

      <Sidebar />

      <div className="dashboard-content">

        <Header />

        <main className="dashboard">

          <div className="dashboard-header">
            <h1>My Tasks</h1>
            <p>Manage and organize your tasks.</p>
          </div>


          {/* Projects */}
          <div id="projects">
  <ProjectSelector
  projects={projects}
  selectedProjectId={selectedProjectId}
  onSelectProject={handleProjectChange}
  tasks={tasks}
/>
</div>


          {/* Add Task */}
          <section className="task-form-section">
            <TaskForm onAddTask={addTask} />
          </section>


          {/* Search and Filters */}
          <div className="task-filters">

            <input
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Todo">Todo</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>

            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
            >
              <option value="All">All Priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>

          </div>


          {/* Task List */}
          <section className="tasks-section" id="tasks">

            <h2>Tasks ({filteredTasks.length})</h2>

            {filteredTasks.length === 0 ? (

              <p className="empty-tasks">
                No matching tasks found.
              </p>

            ) : (

              <div className="task-list">

                {filteredTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onDelete={deleteTask}
                    onEdit={updateTask}
                    onStatusChange={changeStatus}
                  />
                ))}

              </div>

            )}

          </section>

        </main>

      </div>

    </div>
  );
}

export default Dashboard;
