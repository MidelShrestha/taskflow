
function ProjectSelector({
  projects,
  selectedProjectId,
  onSelectProject,
  tasks
}) {

  return (

    <div className="project-selector">

      <h2>My Projects</h2>

      <div className="project-list">

        {projects.map((project) => {

          const projectTasks = tasks.filter(
            (task) => task.projectId === project.id
          );

          return (

            <div
              key={project.id}
              className={
                selectedProjectId === project.id
                  ? "project-item active"
                  : "project-item"
              }
              onClick={() => onSelectProject(project.id)}
            >

              <h3>{project.name}</h3>

              <p>
                {projectTasks.length} Tasks
              </p>

            </div>

          );

        })}

      </div>

    </div>

  );

}

export default ProjectSelector;
