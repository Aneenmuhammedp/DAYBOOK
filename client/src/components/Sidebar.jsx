import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();
  const current = location.pathname;

  return (
    <aside className="sidebar">
      <h3 className="sidebar-title">Daybook</h3>

      <nav>
        <ul className="sidebar-list">
          <li>
            <Link
              to="/"
              className={current === "/" ? "sidebar-link active" : "sidebar-link"}
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="/add"
              className={current === "/add" ? "sidebar-link active" : "sidebar-link"}
            >
              Add Entry
            </Link>
          </li>

          <li>
            <Link
              to="/view"
              className={current === "/view" ? "sidebar-link active" : "sidebar-link"}
            >
              View Entries
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
