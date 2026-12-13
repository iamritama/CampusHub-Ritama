import { CalendarDays, Ticket, Users, Plus, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useApp } from "../context";
import EventCard from "../components/EventCard";
export default function Dashboard(){
 const {events,registrations,user}=useApp(); const mine=registrations.filter(r=>r.email===user.email);
 const stats=[{label:"Available events",value:events.length,icon:CalendarDays},{label:"My registrations",value:mine.length,icon:Ticket},{label:"Total sign-ups",value:registrations.length,icon:Users}];
 return <section className="section page-section"><div className="dashboard-heading"><div><div className="eyebrow dark">{user.role==="admin"?"ADMINISTRATION":"STUDENT SPACE"}</div><h1>{user.role==="admin"?"Admin dashboard":`Welcome back, ${user.name.split(" ")[0]}!`}</h1><p>{user.role==="admin"?"Manage campus events and keep everything running smoothly.":"Here's what's happening in your campus community."}</p></div>{user.role==="admin"&&<Link to="/admin" className="btn btn-primary"><Plus size={17}/> Manage events</Link>}</div>
 <div className="stats-grid">{stats.map(s=><div className="stat-card" key={s.label}><div className="stat-icon"><s.icon size={19}/></div><b>{s.value}</b><span>{s.label}</span></div>)}</div>
 <div className="section-heading compact"><div><h2>{user.role==="admin"?"Recently added events":"Events to look forward to"}</h2><p>{user.role==="admin"?"Your event overview.":"Explore and register for upcoming activities."}</p></div><Link className="text-link" to="/events">Explore all <ArrowUpRight size={16}/></Link></div>
 <div className="event-grid">{events.slice(0,3).map(e=><EventCard key={e.id} event={e}/>)}</div>
 </section>
}
