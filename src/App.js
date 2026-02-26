import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Login from "./components/Login";

import About from "./components/About";
import Contact from "./components/Contact";
import Venues from "./components/Venues";
import Gallery from "./components/Gallery";
import BookEvent from "./components/BookEvent";
import AdminLogin from "./components/AdminLogin";
import AdminPanel from "./components/AdminPanel";


function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/venues" element={<Venues />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/bookevent" element={<BookEvent />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={<AdminPanel />} />
      </Routes>
    </>
  );
}

export default App;