"use client"

// src/App.jsx

// Importing React core and useState hook for state management
import { useState } from "react"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"

// Importing reusable child components (Components Concept)
import LandingPage from "./components/LandingPage"
import LearnMode from "./components/LearnMode"
import QuizMode from "./components/QuizMode"
import DarkModeToggle from "./components/DarkModeToggle"
import InfoPage from "./components/InfoPage"
import GratitudeJournal from "./components/GratitudeJournal"
import Navigation from "./components/Navigation"

// Importing global CSS styling (Styling Concept)
import "./App.css"

export default function App() {
  // State Management: Tracks whether dark mode is enabled
  const [isDarkMode, setIsDarkMode] = useState(false)

  // Props & Events: Function to toggle dark mode
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
  }

  return (
    <Router>
      {/* JSX + Styling: Conditional CSS class applied based on dark/light mode */}
      <div className={`app-container ${isDarkMode ? "dark" : "light"}`}>
        {/* Props: Passing isDarkMode state and toggle function to DarkModeToggle component */}
        <DarkModeToggle isDarkMode={isDarkMode} onToggle={toggleDarkMode} />

        <Navigation isDarkMode={isDarkMode} />

        <Routes>
          <Route path="/" element={<LandingPage isDarkMode={isDarkMode} />} />
          <Route path="/learn" element={<LearnMode isDarkMode={isDarkMode} />} />
          <Route path="/quiz" element={<QuizMode isDarkMode={isDarkMode} />} />
          <Route path="/info" element={<InfoPage isDarkMode={isDarkMode} />} />
          <Route path="/gratitude" element={<GratitudeJournal isDarkMode={isDarkMode} />} />
        </Routes>
      </div>
    </Router>
  )
}
