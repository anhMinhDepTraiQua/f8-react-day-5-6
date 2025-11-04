import { NavLink } from "react-router"
import "./Header.css"

export default function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <h1 className="logo">F88</h1>
        <nav className="nav">
          <NavLink to="/" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Home
          </NavLink>
          <NavLink to="/news" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            News
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            About
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
