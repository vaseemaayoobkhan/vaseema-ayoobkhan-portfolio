import { FaMoon } from "react-icons/fa";

function Header() {
  return (
    <nav className="navbar navbar-expand-lg fixed-top custom-navbar">
      <div className="container">

        {/* Logo */}
        <a className="navbar-brand logo" href="#home">
          Vaseema<span>.</span>
        </a>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
  <ul className="navbar-nav mx-auto">

    <li className="nav-item">
      <a className="nav-link active" href="#home">Home</a>
    </li>

    <li className="nav-item">
      <a className="nav-link" href="#about">About</a>
    </li>

    <li className="nav-item">
      <a className="nav-link" href="#skills">Skills</a>
    </li>

    <li className="nav-item">
      <a className="nav-link" href="#projects">Projects</a>
    </li>

    <li className="nav-item">
      <a className="nav-link" href="#contact">Contact</a>
    </li>

  </ul>
  <div className="nav-buttons d-lg-flex">
    <button className="theme-btn">
      <FaMoon />
    </button>
  </div>
</div>

      </div>
    </nav>
  );
}

export default Header;