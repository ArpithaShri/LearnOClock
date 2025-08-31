"use client" // Next.js directive for using client-side rendering

import { useState, useEffect } from "react" // React hooks for state management and lifecycle
import { Volume2, CheckCircle, XCircle, RotateCcw } from "lucide-react" // Icon library import
import AnalogClock from "./AnalogClock" // Custom clock component for interaction

export default function QuizMode({ isDarkMode }) {
  // State to store the target time user needs to set
  const [targetTime, setTargetTime] = useState({ hours: 3, minutes: 30 })
  // State to store the time selected by the user on the clock
  const [userTime, setUserTime] = useState({ hours: 12, minutes: 0 })
  // State to store correctness status (null = unanswered, true/false = result)
  const [isCorrect, setIsCorrect] = useState(null)
  // State to store score
  const [score, setScore] = useState(0)
  // State to store total attempts
  const [attempts, setAttempts] = useState(0)

  // Function to generate random times (only in 0 or 30-minute intervals)
  const generateRandomTime = () => {
    const hours = Math.floor(Math.random() * 12) // random number from 0–11
    const minutes = Math.random() < 0.5 ? 0 : 30 // 50% chance of 0 or 30
    return { hours, minutes }
  }

  // Function to check if user's time matches the target time
  const checkAnswer = () => {
    const correct = userTime.hours === targetTime.hours && userTime.minutes === targetTime.minutes
    setIsCorrect(correct) // update result state
    setAttempts(attempts + 1) // increment attempt counter

    if (correct) {
      setScore(score + 1) // increment score if correct
      setTimeout(() => {
        nextQuestion() // move to next question after a delay
      }, 2000)
    }
  }

  // Function to move to the next quiz question
  const nextQuestion = () => {
    setTargetTime(generateRandomTime()) // assign new random target time
    setUserTime({ hours: 12, minutes: 0 }) // reset user clock to default
    setIsCorrect(null) // reset correctness state
  }

  // Function to audibly speak user's selected time (Text-to-Speech API)
  const speakTime = () => {
    if ("speechSynthesis" in window) {
      const displayHours = userTime.hours === 0 ? 12 : userTime.hours
      const timeString = `${displayHours}:${userTime.minutes.toString().padStart(2, "0")}`
      const utterance = new SpeechSynthesisUtterance(`You set the time to ${timeString}`)
      utterance.rate = 0.8 // slower speech
      utterance.pitch = 1.1 // slightly higher pitch
      speechSynthesis.speak(utterance)
    }
  }

  // Function to audibly speak the quiz question (Text-to-Speech API)
  const speakQuestion = () => {
    if ("speechSynthesis" in window) {
      const displayHours = targetTime.hours === 0 ? 12 : targetTime.hours
      const timeString = `${displayHours}:${targetTime.minutes.toString().padStart(2, "0")}`
      const utterance = new SpeechSynthesisUtterance(`Set the clock to ${timeString}`)
      utterance.rate = 0.8
      utterance.pitch = 1.1
      speechSynthesis.speak(utterance)
    }
  }

  // Utility function to format hours & minutes as "HH:MM"
  const formatTime = (time) => {
    const displayHours = time.hours === 0 ? 12 : time.hours
    return `${displayHours}:${time.minutes.toString().padStart(2, "0")}`
  }


  // useEffect hook runs on component mount to set the first question
  useEffect(() => {
    setTargetTime(generateRandomTime())
  }, []) // Empty dependency array → runs only once when component mounts

  return (
    <div className={`quiz-mode ${isDarkMode ? "dark" : "light"}`}>
      <br></br>
      {/* Main quiz body */}
      <div className="quiz-main">
        {/* Question section */}
        <div className="quiz-question-section">
          <div className={`quiz-question-container ${isDarkMode ? "dark" : "light"}`}>
            <h2 className="quiz-question-title">Set the clock to:</h2>

            {/* Display target time */}
            <div className={`quiz-target-time ${isDarkMode ? "dark" : "light"}`}>{formatTime(targetTime)}</div>

            {/* Button to repeat question via speech */}
            <button onClick={speakQuestion} className={`quiz-repeat-button ${isDarkMode ? "dark" : "light"}`}>
              <Volume2 />
              Repeat Question
            </button>
          </div>

          {/* Feedback message after answer submission */}
          {isCorrect !== null && (
            <div className={`quiz-feedback ${isCorrect ? "correct" : "incorrect"}`}>
              <div className="quiz-feedback-header">
                {isCorrect ? <CheckCircle /> : <XCircle />}
                <span className="quiz-feedback-title">{isCorrect ? "Correct!" : "Try Again!"}</span>
              </div>
              <p className="quiz-feedback-message">
                {isCorrect
                  ? "Great job! Moving to the next question..."
                  : "Keep trying! Drag the hands to the correct position."}
              </p>
            </div>
          )}
        </div>

        {/* Clock interaction section */}
        <div className="quiz-clock-section">
          <div className={`quiz-clock-container ${isDarkMode ? "dark" : "light"}`}>
            {/* Interactive analog clock for user to set the time */}
            <AnalogClock time={userTime} onTimeChange={setUserTime} isDarkMode={isDarkMode} isInteractive={true} />
          </div>

          {/* User-selected time & action buttons */}
          <div className="quiz-user-time-section">
            
            <div className="quiz-action-buttons">
              {/* Speak user's set time */}
              <button onClick={speakTime} className={`quiz-speak-button ${isDarkMode ? "dark" : "light"}`}>
                <Volume2 />
                Speak My Time
              </button>

              {/* Check if answer is correct */}
              <button
                onClick={checkAnswer}
                disabled={isCorrect === true} // disable if already correct
                className={`quiz-check-button ${isCorrect === true ? "" : `active ${isDarkMode ? "dark" : "light"}`}`}
              >
                Check Answer
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Instructions for the game */}
      <div className={`quiz-instructions ${isDarkMode ? "dark" : "light"}`}>
        <h3>How to play:</h3>
        <ul>
          <li>• Read the target time shown above</li>
          <li>• Drag the hour and minute hands to match that time</li>
          <li>• Click "Check Answer" to see if you're correct</li>
          <li>• Use the speak buttons to hear the times out loud</li>
        </ul>
      </div>
    </div>
  )
}
