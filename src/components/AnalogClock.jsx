"use client"

import { useState, useRef, useCallback, useEffect } from "react"

// Functional Component with Props: Receives current time, event handler, theme, and interaction mode
export default function AnalogClock({ time, onTimeChange, isDarkMode, isInteractive = false }) {
  // State Management: Tracks which clock hand (hour or minute) is currently being dragged
  const [isDragging, setIsDragging] = useState(null)
  const clockRef = useRef(null)

  // Static configuration for clock display (Layout/Styling Concept)
  const clockSize = 300
  const center = clockSize / 2
  const clockRadius = center - 20

  // Calculate angles (12 o'clock is 0 degrees)
  const minuteAngle = time.minutes * 6 - 90 // 6 degrees per minute
  const hourAngle = (time.hours % 12) * 30 + time.minutes * 0.5 - 90 // 30 degrees per hour + minute adjustment

  // Memoized Function: Get mouse position relative to clock center
  const getMousePosition = useCallback(
    (event) => {
      if (!clockRef.current) return { x: 0, y: 0 }

      const rect = clockRef.current.getBoundingClientRect()
      const x = event.clientX - rect.left - center
      const y = event.clientY - rect.top - center
      return { x, y }
    },
    [center],
  )

  // Memoized Function: Convert mouse coordinates to an angle in degrees
  const getAngleFromPosition = useCallback((x, y) => {
    let angle = Math.atan2(y, x) * (180 / Math.PI) + 90
    if (angle < 0) angle += 360
    return angle
  }, [])

  // Event Handler: Start dragging selected clock hand
  const handleMouseDown = (hand) => {
    if (!isInteractive) return
    setIsDragging(hand)
  }

  // Event Handler: Update time while dragging
  const handleMouseMove = useCallback(
    (event) => {
      if (!isDragging || !onTimeChange) return

      const { x, y } = getMousePosition(event)
      const angle = getAngleFromPosition(x, y)

      if (isDragging === "minute") {
        const minutes = Math.round(angle / 6) % 60
        const adjustedMinutes = minutes === 60 ? 0 : minutes
        onTimeChange({ ...time, minutes: adjustedMinutes })
      } else if (isDragging === "hour") {
        const hours = Math.round(angle / 30) % 12
        onTimeChange({ ...time, hours })
      }
    },
    [isDragging, onTimeChange, time, getMousePosition, getAngleFromPosition],
  )

  // Event Handler: Stop dragging
  const handleMouseUp = useCallback(() => {
    setIsDragging(null)
  }, [])

  useEffect(() => {
    if (typeof window !== "undefined") {
      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)

      return () => {
        document.removeEventListener("mousemove", handleMouseMove)
        document.removeEventListener("mouseup", handleMouseUp)
      }
    }
  }, [handleMouseMove, handleMouseUp])

  // Generate hour markers and numbers
  const hourMarkers = []
  const hourNumbers = []

  for (let i = 1; i <= 12; i++) {
    const angle = (i * 30 - 90) * (Math.PI / 180)
    const x1 = center + (clockRadius - 15) * Math.cos(angle)
    const y1 = center + (clockRadius - 15) * Math.sin(angle)
    const x2 = center + clockRadius * Math.cos(angle)
    const y2 = center + clockRadius * Math.sin(angle)

    const numX = center + (clockRadius - 30) * Math.cos(angle)
    const numY = center + (clockRadius - 30) * Math.sin(angle)

    hourMarkers.push(
      <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className={`hour-marker ${isDarkMode ? "dark" : "light"}`} />,
    )

    hourNumbers.push(
      <text key={i} x={numX} y={numY} className={`hour-number ${isDarkMode ? "dark" : "light"}`}>
        {i}
      </text>,
    )
  }

  // Generate minute markers
  const minuteMarkers = []
  for (let i = 0; i < 60; i++) {
    if (i % 5 !== 0) {
      // Skip hour positions
      const angle = (i * 6 - 90) * (Math.PI / 180)
      const x1 = center + (clockRadius - 8) * Math.cos(angle)
      const y1 = center + (clockRadius - 8) * Math.sin(angle)
      const x2 = center + clockRadius * Math.cos(angle)
      const y2 = center + clockRadius * Math.sin(angle)

      minuteMarkers.push(
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className={`minute-marker ${isDarkMode ? "dark" : "light"}`} />,
      )
    }
  }

  // Calculate hand positions
  const hourHandLength = clockRadius * 0.5
  const minuteHandLength = clockRadius * 0.7

  const hourX = center + hourHandLength * Math.cos((hourAngle * Math.PI) / 180)
  const hourY = center + hourHandLength * Math.sin((hourAngle * Math.PI) / 180)

  const minuteX = center + minuteHandLength * Math.cos((minuteAngle * Math.PI) / 180)
  const minuteY = center + minuteHandLength * Math.sin((minuteAngle * Math.PI) / 180)

  // JSX Rendering: SVG-based analog clock
  return (
    <div className="clock-container">
      <svg
        ref={clockRef}
        width={clockSize}
        height={clockSize}
        className={`clock-svg ${isInteractive ? "interactive" : ""}`}
      >
        {/* Clock face */}
        <circle cx={center} cy={center} r={clockRadius} className={`clock-face ${isDarkMode ? "dark" : "light"}`} />

        {/* Hour markers */}
        {hourMarkers}

        {/* Minute markers */}
        {minuteMarkers}

        {/* Hour numbers */}
        {hourNumbers}

        {/* Hour hand */}
        <line
          x1={center}
          y1={center}
          x2={hourX}
          y2={hourY}
          className={`clock-hand hour-hand ${isDarkMode ? "dark" : "light"} ${
            isInteractive ? "interactive" : ""
          } ${isDragging === "hour" ? "dragging" : ""}`}
          onMouseDown={() => handleMouseDown("hour")}
        />

        {/* Minute hand */}
        <line
          x1={center}
          y1={center}
          x2={minuteX}
          y2={minuteY}
          className={`clock-hand minute-hand ${isDarkMode ? "dark" : "light"} ${
            isInteractive ? "interactive" : ""
          } ${isDragging === "minute" ? "dragging" : ""}`}
          onMouseDown={() => handleMouseDown("minute")}
        />

        {/* Center dot */}
        <circle cx={center} cy={center} className={`center-dot ${isDarkMode ? "dark" : "light"}`} />

        {/* Hand labels for accessibility */}
        {isInteractive && (
          <>
            <circle
              cx={hourX}
              cy={hourY}
              className={`hand-indicator hour-indicator ${isDarkMode ? "dark" : "light"}`}
              onMouseDown={() => handleMouseDown("hour")}
            />
            <text x={hourX} y={hourY} className="hand-label">
              H
            </text>

            <circle
              cx={minuteX}
              cy={minuteY}
              className={`hand-indicator minute-indicator ${isDarkMode ? "dark" : "light"}`}
              onMouseDown={() => handleMouseDown("minute")}
            />
            <text x={minuteX} y={minuteY} className="hand-label">
              M
            </text>
          </>
        )}
      </svg>

      {isInteractive && (
        <div className={`clock-instructions ${isDarkMode ? "dark" : "light"}`}>
          <p>
            Drag the <span className="hour-text">red (H)</span> hand for hours
          </p>
          <p>
            Drag the <span className="minute-text">blue (M)</span> hand for minutes
          </p>
        </div>
      )}
    </div>
  )
}
