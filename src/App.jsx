import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { AppProvider } from "./context";
import Layout from "./components/Layout";
const Home=lazy(()=>import("./pages/Home"));
const Events=lazy(()=>import("./pages/Events"));
const EventDetails=lazy(()=>import("./pages/EventDetails"));
const Dashboard=lazy(()=>import("./pages/Dashboard"));
const Registrations=lazy(()=>import("./pages/Registrations"));
const Admin=lazy(()=>import("./pages/Admin"));
function Loading(){return <div className="loading"><div className="spinner"></div><p>Loading page...</p></div>}
export default function App(){return <AppProvider><Suspense fallback={<Loading/>}><Routes><Route element={<Layout/>}><Route path="/" element={<Home/>}/><Route path="/events" element={<Events/>}/><Route path="/events/:id" element={<EventDetails/>}/><Route path="/dashboard" element={<Dashboard/>}/><Route path="/registrations" element={<Registrations/>}/><Route path="/admin" element={<Admin/>}/><Route path="*" element={<Home/>}/></Route></Routes></Suspense></AppProvider>}
