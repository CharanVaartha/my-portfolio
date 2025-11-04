import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import Education from "./Components/Education";
import Footer from "./Components/Footer";
import Project from "./Components/Project";
import Internship from "./Components/Internship";
import './App.css';

function App() {
  return (
    <>
    <Router>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/education" element={<Education />}></Route>
      <Route path="/projects" element={<Project />}></Route>
      <Route path="/interns" element={<Internship />}></Route>
      
    </Routes>
    <Footer />
    </Router>

    </>
  );
}

export default App;
