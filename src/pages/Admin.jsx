import { useState } from "react";
import { Plus, Pencil, Trash2, CalendarDays, Users } from "lucide-react";
import { useApp } from "../context";
import EventForm from "../components/EventForm";
export default function Admin(){
 const {events,registrations,addEvent,updateEvent,deleteEvent,user}=useApp(); const [editing,setEditing]=useState(null); const [showForm,setShowForm]=useState(false);
 if(user.role!=="admin")return <div className="empty-state"><h2>Admin access only</h2><p>Switch to Admin view using the selector in the top bar.</p></div>;
 const save=data=>{editing?updateEvent(data):addEvent(data);setEditing(null);setShowForm(false);};
 return <section className="section page-section"><div className="dashboard-heading"><div><div className="eyebrow dark">CONTROL CENTER</div><h1>Manage events</h1><p>Create, update and remove campus events.</p></div><button className="btn btn-primary" onClick={()=>{setEditing(null);setShowForm(true)}}><Plus size={17}/> Add new event</button></div>
 <div className="stats-grid"><div className="stat-card"><div className="stat-icon"><CalendarDays/></div><b>{events.length}</b><span>Total events</span></div><div className="stat-card"><div className="stat-icon"><Users/></div><b>{registrations.length}</b><span>Total registrations</span></div></div>
 {showForm&&<div className="form-panel"><div className="section-heading compact"><div><h2>{editing?"Edit event":"Create an event"}</h2><p>Fill in the event information below.</p></div></div><EventForm initial={editing} onSave={save} onCancel={()=>{setShowForm(false);setEditing(null)}}/></div>}
 <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Event</th><th>Date</th><th>Category</th><th>Sign-ups</th><th>Actions</th></tr></thead><tbody>{events.map(e=><tr key={e.id}><td><div className="table-event"><span>{e.image}</span><b>{e.title}</b></div></td><td>{new Date(e.date+"T00:00:00").toLocaleDateString("en-IN")}</td><td><span className="category-pill">{e.category}</span></td><td>{registrations.filter(r=>r.eventId===e.id).length}</td><td><div className="table-actions"><button title="Edit" onClick={()=>{setEditing(e);setShowForm(true);window.scrollTo({top:0,behavior:"smooth"})}}><Pencil size={16}/></button><button title="Delete" className="danger" onClick={()=>{if(confirm(`Delete ${e.title}?`))deleteEvent(e.id)}}><Trash2 size={16}/></button></div></td></tr>)}</tbody></table>{events.length===0&&<div className="empty-state">No events yet. Add your first event.</div>}</div>
 </section>
}
