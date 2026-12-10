import { NavLink, Outlet } from "react-router";

function Layout() {
  return (
    <div>
      <header className="topbar">
        <h1 className="brand">To-Do List</h1>
        <nav className="menu">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/members">Members</NavLink>
          <NavLink to="/skills">Skills</NavLink>
          <NavLink to="/desks">Desks</NavLink>
          <NavLink to="/tasks">Tasks</NavLink>
        </nav>
      </header>

      <main className="page">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;