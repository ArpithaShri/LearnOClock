"use client"

import { useState } from "react"
import AnalogClock from "./AnalogClock"

// --- Stateless functional components for icons (reusable UI assets) ---
const ArrowLeftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    {/* Path for a left arrow icon */}
    <path d="M19 12H5M12 19l-7-7 7-7" />
  </svg>
)

const Volume2Icon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    {/* Speaker shape */}
    <polygon points="11,5 6,9 2,9 2,15 6,15 11,19" />
    {/* Sound waves */}
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
  </svg>
)

// --- Main Learn Mode Component ---
export default function LearnMode({ isDarkMode }) {
  // React state: current time in hours and minutes
  const [currentTime, setCurrentTime] = useState({ hours: 12, minutes: 0 })

  // Pre-generate list of time buttons (from 12:00 to 11:30, half-hour intervals)
  const timeButtons = []
  for (let hour = 12; hour >= 1; hour--) {
    // Push both :00 and :30 versions of the time
    timeButtons.push({ hours: hour === 12 ? 0 : hour, minutes: 0 })
    timeButtons.push({ hours: hour === 12 ? 0 : hour, minutes: 30 })
  }
  timeButtons.reverse() // Ensure ascending time order

  // --- Event handler for clicking a time button ---
  const handleTimeButtonClick = (time) => {
    setCurrentTime(time) // Updates state so UI and clock update
  }

  // --- Function to speak the current time aloud ---
  const speakTime = () => {
    if ("speechSynthesis" in window) {
      // Browser API check
      const displayHours = currentTime.hours === 0 ? 12 : currentTime.hours
      const timeString = `${displayHours}:${currentTime.minutes.toString().padStart(2, "0")}`
      const utterance = new SpeechSynthesisUtterance(`The time is ${timeString}`)
      // Adjust speech characteristics
      utterance.rate = 0.8
      utterance.pitch = 1.1
      speechSynthesis.speak(utterance)
    }
  }

  // --- Utility function to format time for display ---
  const formatTime = (hours, minutes) => {
    const displayHours = hours === 0 ? 12 : hours
    return `${displayHours}:${minutes.toString().padStart(2, "0")}`
  }

  return (
    <div className={`learn-mode ${isDarkMode ? "dark" : "light"}`}>
      <br></br>

      {/* Main Content Section */}
      <div className="learn-main">
        {/* Clock Display Section */}
        <div className="learn-clock-section">
          <div className={`learn-clock-container ${isDarkMode ? "dark" : "light"}`}>
            {/* AnalogClock child component with interactivity enabled */}
            <AnalogClock
              time={currentTime} // Passing state as props
              onTimeChange={setCurrentTime} // Callback to update parent state
              isDarkMode={isDarkMode} // Styling prop
              isInteractive={true} // Allows drag-and-drop on clock hands
            />
          </div>

          {/* Time Display + Speak Button */}
          <div className="learn-time-display">
            <div className={`learn-current-time ${isDarkMode ? "dark" : "light"}`}>
              {formatTime(currentTime.hours, currentTime.minutes)}
            </div>

            <button
              onClick={speakTime} // Trigger speech synthesis
              className={`learn-speak-button ${isDarkMode ? "dark" : "light"}`}
            >
              <Volume2Icon /> {/* Icon for sound */}
              Speak Time
            </button>
          </div>
        </div>

        {/* Time Button Selection Section */}
        <div className="learn-buttons-section">
          <h2 className="learn-buttons-title">Click a time to practice!</h2>

          <div className="learn-buttons-grid">
            {/* Render all pre-generated time buttons */}
            {timeButtons.map((time, index) => (
              <button
                key={index}
                onClick={() => handleTimeButtonClick(time)}
                className={`learn-time-button ${
                  // Conditional active/inactive styling based on state match
                  currentTime.hours === time.hours && currentTime.minutes === time.minutes ? "active" : "inactive"
                } ${isDarkMode ? "dark" : "light"}`}
              >
                {formatTime(time.hours, time.minutes)}
              </button>
            ))}
          </div>

          {/* Instructions List */}
          <div className={`learn-instructions ${isDarkMode ? "dark" : "light"}`}>
            <h3>How to use:</h3>
            <ul>
              <li>• Click any time button to set the clock</li>
              <li>• Drag the clock hands to practice</li>
              <li>• Use the "Speak Time" button to hear the time</li>
            </ul>
          </div>
        </div>
      </div>
      <br></br>
    </div>
  )
}
