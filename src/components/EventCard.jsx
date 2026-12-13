import { CalendarDays, MapPin, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
export default function EventCard({ event, registered = false }) {
  return <article className="event-card">
    <div className={`event-art ${event.color || "violet"}`}><span>{event.image || "📌"}</span><small>{event.category}</small></div>
    <div className="event-body">
      <div className="event-date"><CalendarDays size={14}/>{new Date(event.date + "T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})} · {event.time}</div>
      <h3>{event.title}</h3><p>{event.description}</p>
      <div className="event-meta"><span><MapPin size={14}/>{event.venue}</span><span>{event.seats} seats</span></div>
      <Link className="text-link" to={`/events/${event.id}`}>{registered ? "View registration" : "View details"} <ArrowUpRight size={15}/></Link>
    </div>
  </article>;
}
