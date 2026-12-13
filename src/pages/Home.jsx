import { Link } from "react-router-dom";
import { ArrowRight, CalendarCheck, Users, Sparkles, Code2, Heart, GraduationCap } from "lucide-react";
import { useApp } from "../context";
import EventCard from "../components/EventCard";
export default function Home() {
 const {events,registrations}=useApp();
 return <><section className="hero">
   <div className="hero-copy"><div className="eyebrow"><Sparkles size={14}/> YOUR CAMPUS, YOUR MOMENTS</div><h1>Make every campus<br/><span>moment count.</span></h1><p>Discover events, meet your community and make memories that last. Everything happening on campus, all in one place.</p><div className="hero-actions"><Link to="/events" className="btn btn-light">Explore events <ArrowRight size={17}/></Link><Link to="/dashboard" className="hero-link">Go to dashboard</Link></div><div className="hero-stats"><div><b>{events.length.toString().padStart(2,"0")}</b><small>Upcoming events</small></div><div><b>{registrations.length.toString().padStart(2,"0")}</b><small>Registrations</small></div><div><b>01</b><small>Campus community</small></div></div></div>
   <div className="hero-visual"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="hero-emoji">🎓</div><div className="float-card float-top"><span>🎤</span><div><b>Find your crowd</b><small>Events for everyone</small></div></div><div className="float-card float-bottom"><span>✨</span><div><b>Make it memorable</b><small>Your next story starts here</small></div></div></div>
 </section>
 <section className="section"><div className="section-heading"><div><div className="eyebrow dark">DON'T MISS OUT</div><h2>Upcoming events</h2><p>What's happening around campus.</p></div><Link className="text-link" to="/events">View all events <ArrowRight size={16}/></Link></div><div className="event-grid">{events.slice(0,3).map(e=><EventCard key={e.id} event={e}/>)}</div></section>
 <section className="promo-strip"><div className="promo-icon"><CalendarCheck/></div><div><h3>There's always something happening.</h3><p>Browse events and reserve your spot in just a few clicks.</p></div><Link to="/events" className="btn btn-dark">Find an event <ArrowRight size={16}/></Link></section>
 <section className="creator-section">
   <div className="creator-glow"></div>
   <div className="creator-avatar"><GraduationCap size={34}/><span>RG</span></div>
   <div className="creator-copy"><div className="eyebrow dark"><Sparkles size={13}/> THE PERSON BEHIND THE PROJECT</div><h2>Built with purpose.<br/><span>Made for campus life.</span></h2><p>Hi, I'm <strong>Ritama Ghosh</strong>, a BCA final-year student. CampusHub is my project to make discovering, managing and joining campus events feel simple, connected and exciting.</p><div className="creator-tags"><span><Code2 size={14}/> React project</span><span><GraduationCap size={14}/> BCA project</span><span><Heart size={14}/> Made with care</span></div></div>
   <div className="creator-signature"><small>PROJECT CREATOR</small><strong>Ritama Ghosh</strong><span>CampusHub · 2026</span></div>
 </section>
 </>;
}
