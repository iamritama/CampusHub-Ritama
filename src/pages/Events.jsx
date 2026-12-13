import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { useApp } from "../context";
import EventCard from "../components/EventCard";
export default function Events(){
 const {events}=useApp(); const [search,setSearch]=useState(""); const [category,setCategory]=useState("All");
 const filtered=useMemo(()=>events.filter(e=>(category==="All"||e.category===category)&&`${e.title} ${e.description} ${e.venue}`.toLowerCase().includes(search.toLowerCase())),[events,search,category]);
 return <section className="section page-section"><div className="page-title"><div className="eyebrow dark">CAMPUS CALENDAR</div><h1>Explore events</h1><p>Find something you love. Your next campus experience is one click away.</p></div>
 <div className="filter-bar"><div className="search-box"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search events, venues..."/></div><div className="category-filter"><SlidersHorizontal size={16}/><select value={category} onChange={e=>setCategory(e.target.value)}>{["All","Technology","Cultural","Workshop","Sports","Seminar","Other"].map(x=><option key={x}>{x}</option>)}</select></div></div>
 <div className="results-line">{filtered.length} event{filtered.length!==1?"s":""} found</div>
 {filtered.length?<div className="event-grid">{filtered.map(e=><EventCard key={e.id} event={e}/>)}</div>:<div className="empty-state"><span>🔎</span><h3>No events found</h3><p>Try another search term or category.</p></div>}
 </section>
}
