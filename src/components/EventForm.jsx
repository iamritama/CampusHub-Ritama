import { useEffect, useState } from "react";
const blank = { title:"", category:"Technology", date:"", time:"10:00 AM", venue:"", description:"", organizer:"", seats:100, color:"violet", image:"📌" };
export default function EventForm({ initial, onSave, onCancel }) {
  const [form,setForm] = useState(initial || blank);
  useEffect(()=>setForm(initial || blank),[initial]);
  const change = e => setForm({...form,[e.target.name]:e.target.value});
  const submit = e => { e.preventDefault(); onSave({...form,seats:Number(form.seats)}); setForm(blank); };
  return <form className="event-form" onSubmit={submit}>
    <div className="form-grid">
      <label>Event title<input name="title" value={form.title} onChange={change} required placeholder="e.g. TechFest 2026"/></label>
      <label>Category<select name="category" value={form.category} onChange={change}>{["Technology","Cultural","Workshop","Sports","Seminar","Other"].map(x=><option key={x}>{x}</option>)}</select></label>
      <label>Date<input type="date" name="date" value={form.date} onChange={change} required/></label>
      <label>Time<input name="time" value={form.time} onChange={change} required placeholder="10:00 AM"/></label>
      <label>Venue<input name="venue" value={form.venue} onChange={change} required placeholder="Main Auditorium"/></label>
      <label>Organizer<input name="organizer" value={form.organizer} onChange={change} required placeholder="Department / Committee"/></label>
      <label>Available seats<input type="number" min="1" name="seats" value={form.seats} onChange={change} required/></label>
      <label>Emoji / icon<input name="image" value={form.image} onChange={change} placeholder="🎓"/></label>
    </div>
    <label>Description<textarea name="description" rows="3" value={form.description} onChange={change} required placeholder="Tell students what this event is about..."/></label>
    <div className="form-actions"><button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button><button className="btn btn-primary">{initial ? "Save changes" : "Create event"}</button></div>
  </form>;
}
