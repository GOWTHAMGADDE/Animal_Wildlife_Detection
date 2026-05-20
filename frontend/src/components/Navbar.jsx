import { Link, NavLink } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const navClass = ({ isActive }) =>
  `rounded-full px-3 py-1.5 text-sm transition ${
    isActive
      ? "bg-emerald-600 text-white"
      : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
  }`;

export default function Navbar({ darkMode, onToggle }) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/50 bg-white/75 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/75">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="text-lg font-semibold tracking-tight text-emerald-700 dark:text-emerald-400">
          WildSight AI
        </Link>
        <nav className="flex items-center gap-2">
          <NavLink to="/" className={navClass}>Home</NavLink>
          <NavLink to="/detect" className={navClass}>Detection</NavLink>
          <NavLink to="/about" className={navClass}>About</NavLink>
          <NavLink to="/contact" className={navClass}>Contact</NavLink>
          <ThemeToggle darkMode={darkMode} onToggle={onToggle} />
        </nav>
      </div>
    </header>
  );
}
