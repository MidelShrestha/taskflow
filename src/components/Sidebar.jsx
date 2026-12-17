
import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        TaskFlow
      </div>

      <nav className="sidebar-nav">

        <a href="/" className="active">
          Dashboard
        </a>

        <a href="#tasks">
          My Tasks
        </a>

        <a href="#projects">
          Projects
        </a>

        <a href="#settings">
          Settings
        </a>

      </nav>

    </aside>
  );
}

export default Sidebar;
