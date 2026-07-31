import "./Navbar.css";
import { FaRocket } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <FaRocket />
        <span>Contentful Blog</span>
      </div>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#blogs">Blogs</a>
        <a href="#about">About</a>
      </div>
    </nav>
  );
}

export default Navbar;