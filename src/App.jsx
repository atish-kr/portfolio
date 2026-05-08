import { BrowserRouter, Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar"
import CursorGlow from "./components/CursorGlow"

import Home from "./pages/Home"
import AboutPage from "./pages/AboutPage"
import SkillsPage from "./pages/SkillsPage"
import ProjectsPage from "./pages/ProjectsPage"
import ContactPage from "./pages/ContactPage"
import ScrollToTop from "./components/ScrollToTop"

function App() {
  return (

    <BrowserRouter>

    <ScrollToTop />

      <div className="relative">

        <CursorGlow />

        <div className="relative z-10">

          <Navbar />

          <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/about" element={<AboutPage />} />

            <Route path="/skills" element={<SkillsPage />} />

            <Route path="/projects" element={<ProjectsPage />} />

            <Route path="/contact" element={<ContactPage />} />

          </Routes>

        </div>

      </div>

    </BrowserRouter>

  )
}

export default App