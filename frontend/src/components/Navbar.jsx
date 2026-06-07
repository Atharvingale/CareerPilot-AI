import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/resume", label: "Resume" },
  { to: "/interview", label: "Interview" },
  { to: "/dashboard", label: "Progress" },
  { to: "/profile", label: "Profile" },
];

function Navbar() {
  return (
    <nav className="navbar" aria-label="Primary navigation">
      <NavLink className="brand" to="/">
        <img src="/favicon.svg" alt="" />
        <span>CareerPilot AI</span>
      </NavLink>

      <div className="nav-links">
        {navItems.map((item) => (
          <NavLink
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            end={item.to === "/"}
            key={item.to}
            to={item.to}
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
