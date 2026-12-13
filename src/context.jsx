import { createContext, useContext, useEffect, useState } from "react";
import { initialEvents } from "./data";

const AppContext = createContext(null);
export function AppProvider({ children }) {
  const [events, setEvents] = useState(() => JSON.parse(localStorage.getItem("campus_events") || "null") || initialEvents);
  const [registrations, setRegistrations] = useState(() => JSON.parse(localStorage.getItem("campus_registrations") || "[]"));
  const [user, setUser] = useState(() => {
    const savedUser = JSON.parse(localStorage.getItem("campus_user") || "null");
    if (!savedUser || savedUser.name === "Alex Morgan") return { name: "Ritama Ghosh", email: "ritama@student.edu", role: savedUser?.role || "student" };
    return savedUser;
  });

  useEffect(() => localStorage.setItem("campus_events", JSON.stringify(events)), [events]);
  useEffect(() => localStorage.setItem("campus_registrations", JSON.stringify(registrations)), [registrations]);
  useEffect(() => localStorage.setItem("campus_user", JSON.stringify(user)), [user]);

  const register = (eventId) => {
    if (registrations.some(r => r.eventId === eventId && r.email === user.email)) return false;
    setRegistrations(prev => [...prev, { id: Date.now(), eventId, name: user.name, email: user.email, registeredAt: new Date().toISOString() }]);
    return true;
  };
  const cancelRegistration = (id) => setRegistrations(prev => prev.filter(r => r.id !== id));
  const addEvent = (event) => setEvents(prev => [{ ...event, id: Date.now() }, ...prev]);
  const updateEvent = (updated) => setEvents(prev => prev.map(e => e.id === updated.id ? updated : e));
  const deleteEvent = (id) => { setEvents(prev => prev.filter(e => e.id !== id)); setRegistrations(prev => prev.filter(r => r.eventId !== id)); };

  return <AppContext.Provider value={{ events, registrations, user, setUser, register, cancelRegistration, addEvent, updateEvent, deleteEvent }}>{children}</AppContext.Provider>;
}
export const useApp = () => useContext(AppContext);
