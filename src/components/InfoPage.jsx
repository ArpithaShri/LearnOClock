"use client"

import React, { Component } from "react"

const ClockIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12,6 12,12 16,14" />
  </svg>
)

const StarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
  </svg>
)

const BrainIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
    <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
  </svg>
)

export default class InfoPage extends Component {
  render() {
    const { isDarkMode } = this.props

    return (
      <div className={`info-page ${isDarkMode ? "dark" : "light"}`}>
        <div className="info-container">
          {/* Header Section */}
          <div className="info-header">
            <ClockIcon />
            <h1 className="info-title">About Learn O'Clock</h1>
            <p className={`info-subtitle ${isDarkMode ? "dark" : "light"}`}>
              Empowering autistic children to master time-telling skills
            </p>
          </div>

          {/* Main Content */}
          <div className="info-content">
            <div className={`info-section ${isDarkMode ? "dark" : "light"}`}>
              <h2>Mission</h2>
              <p>
                Learn O'Clock is an interactive educational web application specifically designed to help autistic
                children develop time-telling skills using analog clocks. We believe that every child deserves access to
                engaging, accessible learning tools that respect their unique learning style and sensory needs.
              </p>
            </div>

            <div className={`info-section ${isDarkMode ? "dark" : "light"}`}>
              <h2>Key Features</h2>
              <div className="features-grid">
                <div className="feature-card">
                  <StarIcon />
                  <h3>Two Learning Modes</h3>
                  <p>Learn Mode for practice and exploration, Quiz Mode for skill assessment.</p>
                </div>
                <div className="feature-card">
                  <BrainIcon />
                  <h3>Interactive Experience</h3>
                  <p>Draggable clock hands and audio feedback through speech synthesis.</p>
                </div>
              </div>
            </div>

            <div className={`info-section ${isDarkMode ? "dark" : "light"}`}>
              <h2>Designed for Success</h2>
              <p>
                The application provides a safe, engaging, and structured learning environment with audio feedback
                through speech synthesis, and a calming dark/light theme toggle to accommodate sensory preferences. With
                its intuitive interface, clear visual cues, and step-by-step learning approach, Learn O'Clock makes
                analog clock reading accessible and enjoyable for children with autism spectrum disorders.
              </p>
            </div>

            <div className={`info-section ${isDarkMode ? "dark" : "light"}`}>
              <h2>Building Life Skills</h2>
              <p>
                Time-telling is an essential life skill that promotes independence and confidence. The app helps
                children build these crucial abilities at their own pace, celebrating every milestone along the way. We
                understand that each child learns differently, and our flexible approach ensures that learning remains
                enjoyable and stress-free.
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }
}
