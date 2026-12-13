import { CalendarDays, MapPin, XCircle, Ticket } from "lucide-react";
import { Link } from "react-router-dom";
import { useApp } from "../context";
export default function Registrations(){
 const {registrations,events,user,cancelRegistration}=useApp(); const mine=registrations.filter(r=>r.email===user.email);
 return <section className="section page-section"><div className="page-title"><div className="eyebrow dark">YOUR EVENT PASSES</div><h1>My registrations</h1><p>All the campus experiences you've signed up for.</p></div>
 {mine.length?<div className="registration-list">{mine.map(r=>{const e=events.find(x=>x.id===r.eventId);if(!e)return null;return <article className="registration-card" key={r.id}><div className={`ticket-art ${e.color}`}>{e.image}</div><div className="registration-info"><span className="status-pill">Confirmed</span><h3>{e.title}</h3><div><CalendarDays size={14}/>{new Date(e.date+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})} · {e.time}</div><div><MapPin size={14}/>{e.venue}</div></div><div className="registration-actions"><Link to={`/events/${e.id}`} className="text-link">View event</Link><button className="cancel-link" onClick={()=>{if(confirm("Cancel this registration?"))cancelRegistration(r.id)}}><XCircle size={15}/> Cancel</button></div></article>})}</div>:<div className="empty-state"><span><Ticket size={32}/></span><h3>No registrations yet</h3><p>Find an event and reserve your spot to see it here.</p><Link className="btn btn-primary" to="/events">Explore events</Link></div>}
 </section>
}
