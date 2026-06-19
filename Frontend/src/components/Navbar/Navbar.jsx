import { Link } from "react-router-dom";
import ThemeToggle from "../ThemeToggle/ThemeToggle";

import "./Navbar.css";

function Navbar() {

  return (

    <nav className="navbar">

      <div className="navbar-logo">

        Graph Visualizer

      </div>

      <div className="navbar-links">

        <Link
          to="/"
          className="nav-link"
        >
          Home
        </Link>

        <Link
          to="/about"
          className="nav-link"
        >
          About
        </Link>

        <ThemeToggle />

      </div>

    </nav>

  );

}

export default Navbar;