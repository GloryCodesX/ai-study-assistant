
import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import Summaries from "./pages/Summaries";
import Flashcards from "./pages/Flashcards";
import DashboardLayout from "./layouts/DashboardLayout";
import PublicLayout from "./layouts/PublicLayout";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Services from "./pages/Services";



function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <Routes>
      <Route element ={<PublicLayout/>}>

      <Route path="/" element={<Home />} />
      
     <Route path="/about" element ={<About/>}/>

     <Route path="/contact" element={<Contact/>}/>

     <Route path="/services" element={<Services/>}/>
      </Route>

      <Route path="/register" element={<Register />} />

      <Route path="/login" element={<Login />} />

      <Route element={<DashboardLayout />}>

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/upload" element={<Upload />} />

        <Route path="/summaries" element={<Summaries />} />

        <Route path="/flashcards" element={<Flashcards />} />
        </Route>

        </Routes>  
      
    {/* Your other pages/components */}
    </div>
  );
}

export default App;

