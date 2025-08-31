"use client"

import { Link } from "react-router-dom"

// --- Stateless icon components for reusability ---
const BookOpenIcon = () => (
  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
)

const BrainIcon = () => (
  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
    <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
  </svg>
)

const ClockIcon = () => (
  <svg width="64" height="64" viewBox="1 0 24 22" fill="none" stroke="#3b82f6" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12,6 12,12 16,14" />
  </svg>
)

// --- Main Landing Page Component ---
export default function LandingPage({ isDarkMode }) {
  return (
    <div className={`landing-container ${isDarkMode ? "dark" : "light"}`}>
      {/* Header Section */}
      <div className="landing-header">
        <div className="landing-title-container">
          {/* Nested Component: SVG icon as part of layout */}
          <ClockIcon className="landing-clock-icon" />
          <h1 className="landing-title">Learn O'Clock</h1>
        </div>
        {/* Props usage for conditional styling based on dark mode */}
        <p className={`landing-subtitle ${isDarkMode ? "dark" : "light"}`}>
          A fun and interactive way to learn how to read analog clocks!
        </p>
      </div>

      {/* Mode Selection Buttons */}
      <div className="landing-buttons">
        {/* Learn Mode Button */}
        <Link to="/learn" className={`landing-button learn ${isDarkMode ? "dark" : "light"}`}>
          <div className="landing-button-content">
            {/* Nested Component: Icon */}
            <BookOpenIcon className="landing-button-icon" />
            <h2 className="landing-button-title">Learn Mode</h2>
            <p className="landing-button-description">
              Practice reading time with interactive clock hands and helpful time buttons
            </p>
          </div>
        </Link>

        {/* Quiz Mode Button */}
        <Link to="/quiz" className={`landing-button quiz ${isDarkMode ? "dark" : "light"}`}>
          <div className="landing-button-content">
            <BrainIcon className="landing-button-icon" />
            <h2 className="landing-button-title">Quiz Mode</h2>
            <p className="landing-button-description">Test your skills by setting the clock to match the given time</p>
          </div>
        </Link>
      </div>

      {/* Footer Section */}
      <div className={`landing-footer ${isDarkMode ? "dark" : "light"}`}>
        <p>Click on any mode to start learning!</p>
      </div>
    </div>
  )
}
