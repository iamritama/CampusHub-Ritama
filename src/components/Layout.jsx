import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { CalendarDays, LayoutDashboard, Ticket, Compass, GraduationCap, Sparkles } from "lucide-react";
import { useApp } from "../context";

export default function Layout() {
  const { user, setUser } = useApp();
  const navigate = useNavigate();
  const nav = [
    { to: "/", label: "Home", icon: Compass },
    { to: "/events", label: "Explore events", icon: CalendarDays },
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/registrations", label: "My registrations", icon: Ticket }
  ];
  return <div className="app-shell">
    <header className="topbar">
      <NavLink to="/" className="brand"><span className="brand-mark"><GraduationCap size={21}/></span><span>Campus<span className="brand-accent">Hub</span><small className="brand-tagline">CAMPUS, CONNECTED.</small></span></NavLink>
      <nav className="main-nav">{nav.map(n => <NavLink key={n.to} to={n.to} end={n.to === "/"}><n.icon size={16}/>{n.label}</NavLink>)}</nav>
      <div className="top-actions">
        <label className="role-switch"><span>{user.role === "admin" ? "Admin" : "Student"}</span><select value={user.role} onChange={e => setUser({...user, role:e.target.value})}><option value="student">Student view</option><option value="admin">Admin view</option></select></label>
        <div className="avatar">{user.name.split(" ").map(x=>x[0]).join("").slice(0,2)}</div>
      </div>
    </header>
    <main className="page-wrap"><Outlet /></main>
    <footer className="footer"><span>© 2026 CampusHub · A campus community experience</span><span>Designed &amp; Developed by <strong>Ritama Ghosh</strong> <span className="heart">♥</span></span></footer>
  </div>;
}
