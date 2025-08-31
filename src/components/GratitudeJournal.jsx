"use client"

import React, { Component } from "react"

const JarIcon = () => (
  <svg width="120" height="160" viewBox="0 0 120 160" fill="none" className="gratitude-jar">
    <rect x="20" y="40" width="80" height="100" rx="8"
      fill="rgba(59, 130, 246, 0.1)" stroke="currentColor" strokeWidth="2" />
    <rect x="15" y="30" width="90" height="15" rx="4"
      fill="rgba(59, 130, 246, 0.2)" stroke="currentColor" strokeWidth="2" />
    <rect x="18" y="35" width="84" height="8" rx="2"
      fill="rgba(59, 130, 246, 0.15)" stroke="currentColor" strokeWidth="1" />
  </svg>
)

const HeartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06
      a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78
      1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
)

const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14
      18.18,21.02 12,17.77 5.82,21.02 7,14.14
      2,9.27 8.91,8.26" />
  </svg>
)

export default class GratitudeJournal extends Component {
  constructor(props) {
    super(props)
    this.state = {
      gratitudeNote: "",
      gratitudeNotes: [],
      showAllNotes: false,
    }
  }

  componentDidMount() {
    const savedNotes = localStorage.getItem("gratitudeNotes")
    if (savedNotes) {
      this.setState({ gratitudeNotes: JSON.parse(savedNotes) })
    }
  }

  componentDidUpdate(_, prevState) {
    if (prevState.gratitudeNotes !== this.state.gratitudeNotes) {
      localStorage.setItem("gratitudeNotes", JSON.stringify(this.state.gratitudeNotes))
    }
  }

  getRandomColor = () => {
    const colors = ["#fef3c7","#fce7f3","#e0f2fe","#f0fdf4",
                    "#fef2e2","#f3e8ff","#ecfdf5","#fff1f2"]
    return colors[Math.floor(Math.random() * colors.length)]
  }

  addGratitudeNote = () => {
    const { gratitudeNote, gratitudeNotes } = this.state
    if (gratitudeNote.trim()) {
      const newNote = {
        id: Date.now(),
        text: gratitudeNote.trim(),
        date: new Date().toLocaleDateString(),
        color: this.getRandomColor(),
      }

      this.setState(
        { gratitudeNotes: [...gratitudeNotes, newNote], gratitudeNote: "" },
        () => {
          if ("speechSynthesis" in window) {
            const utterance = new SpeechSynthesisUtterance(`Added to gratitude jar: ${newNote.text}`)
            utterance.rate = 0.8
            utterance.pitch = 1.1
            speechSynthesis.speak(utterance)
          }
        }
      )
    }
  }

  clearGratitudeNotes = () => {
    if (window.confirm("Are you sure you want to clear all your gratitude notes?")) {
      this.setState({ gratitudeNotes: [] })
      localStorage.removeItem("gratitudeNotes")
    }
  }

  handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      this.addGratitudeNote()
    }
  }

  render() {
    const { isDarkMode } = this.props
    const { gratitudeNote, gratitudeNotes, showAllNotes } = this.state

    return (
      <div className={`gratitude-page ${isDarkMode ? "dark" : "light"}`}>
        <div className="gratitude-container">
          {/* Header */}
          <div className="gratitude-header">
            <HeartIcon />
            <h1 className="gratitude-title">Gratitude Journal</h1>
            <p className={`gratitude-subtitle ${isDarkMode ? "dark" : "light"}`}>
              Building positive habits through thankfulness
            </p>
          </div>

          {/* Info */}
          <div className={`gratitude-info ${isDarkMode ? "dark" : "light"}`}>
            <h2>Why Gratitude Matters</h2>
            <p>
              Gratitude journaling helps children build resilience, emotional intelligence,
              and positive thinking. It helps kids see the good in everyday life.
              It strengthens relationships, supports emotional balance, and builds lasting self-esteem.
            </p>
          </div>

          {/* Input */}
          <div className={`gratitude-input-section ${isDarkMode ? "dark" : "light"}`}>
            <h3>What are you thankful for today?</h3>
            <div className="input-container">
              <textarea
                value={gratitudeNote}
                onChange={(e) => this.setState({ gratitudeNote: e.target.value })}
                onKeyPress={this.handleKeyPress}
                placeholder="I am grateful for..."
                className={`gratitude-input ${isDarkMode ? "dark" : "light"}`}
                rows="3"
              />
              <button
                onClick={this.addGratitudeNote}
                disabled={!gratitudeNote.trim()}
                className={`add-button ${isDarkMode ? "dark" : "light"}`}
              >
                <HeartIcon />
                Add to Gratitude Jar
              </button>
            </div>
          </div>

          {/* Jar Visualization */}
          <div className="jar-section">
            <div className="jar-container">
              <JarIcon />
              <div className="jar-notes">
                {gratitudeNotes.slice(-6).map((note, index) => (
                  <div
                    key={note.id}
                    className="gratitude-slip"
                    style={{
                      backgroundColor: note.color,
                      transform: `rotate(${(index % 2 === 0 ? 1 : -1) *
                        (Math.random() * 10 + 5)}deg)`,
                      left: `${20 + (index % 3) * 25}%`,
                      top: `${60 + Math.floor(index / 3) * 20}%`,
                    }}
                  >
                    <StarIcon />
                    <span className="slip-text">{note.text.substring(0, 20)}...</span>
                  </div>
                ))}
              </div>
              <p className={`jar-count ${isDarkMode ? "dark" : "light"}`}>
                {gratitudeNotes.length} grateful moments collected!
              </p>
            </div>
          </div>

          {/* Notes Section */}
          <div className="notes-section">
            <button
              onClick={() => this.setState({ showAllNotes: !showAllNotes })}
              className={`read-notes-button ${isDarkMode ? "dark" : "light"}`}
            >
              {showAllNotes ? "Hide My Notes" : "Read My Notes"}
            </button>

            {showAllNotes && (
              <div className={`all-notes ${isDarkMode ? "dark" : "light"}`}>
                <div className="notes-header">
                  <h3>Your Gratitude Collection</h3>
                  <button
                    onClick={this.clearGratitudeNotes}
                    className={`clear-notes-button ${isDarkMode ? "dark" : "light"}`}
                  >
                    Clear My Notes
                  </button>
                </div>
                <br />
                {gratitudeNotes.length === 0 ? (
                  <p className="no-notes">
                    No notes yet. Start by adding something you're grateful for!
                  </p>
                ) : (
                  <div className="notes-grid">
                    {gratitudeNotes.map((note) => (
                      <div key={note.id} className="note-card" style={{ backgroundColor: note.color }}>
                        <StarIcon />
                        <p className="note-text">{note.text}</p>
                        <span className="note-date">{note.date}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }
}
