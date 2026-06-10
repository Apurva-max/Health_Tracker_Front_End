import { NavLink, useNavigate, Outlet } from "react-router-dom";

const Navbar = ({ theme, setTheme }) => {
  const navigate = useNavigate();

  return (
    <>
      <div className="nav-container">

        {/* Center Links */}
        <ul className="nav-center">
          <li><NavLink to="/" className="nav-btn">Home</NavLink></li>
          <li><NavLink to="/dashboard" className="nav-btn">Dashboard</NavLink></li>
          <li><NavLink to="/goals" className="nav-btn">Goals</NavLink></li>
          <li><NavLink to="/history" className="nav-btn">History</NavLink></li>
          <li><NavLink to="/log" className="nav-btn">LogEntry</NavLink></li>
        </ul>

        {/* RIGHT SIDE */}
        <div className="right-controls">

          <button
            className="theme-toggle"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          <button className="btn" onClick={() => navigate('/goals')}>
            Add Goals
          </button>

        </div>
      </div>

      {/* Page content render hoga yaha */}
      <Outlet />
    </>
  );
};

export default Navbar;