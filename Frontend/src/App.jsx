import React, { useState } from 'react'
import FaceDetect from './components/FacialDetect'
import Nav from './components/Nav'
import Heading_Sec from './components/Heading_Sec'
import MoodSongs from './components/MoodSongs'
import Login from './components/Login'

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showLogin, setShowLogin] = useState(false)
  const [song, setSong] = useState([])

  const handleLogin = ({ email, password }) => {
    setIsLoggedIn(true)
    setShowLogin(false)  // return to main app after login
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setSong([])
  }

  // Called by FacialDetect when INITIATE SCAN is clicked
  const handleDetectAttempt = () => {
    if (!isLoggedIn) {
      setShowLogin(true)  // not logged in → show login page
      return false         // block the scan
    }
    return true            // logged in → allow the scan
  }

  // ── Show login page only when detect was attempted without auth ──
  if (showLogin) {
    return (
      <Login
        onLogin={handleLogin}
        onBack={() => setShowLogin(false)}  // ← BACK TO HOME
      />
    )
  }

  // ── Main app always visible ──────────────────────────────────────
  return (
    <div style={{ background: '#080808', minHeight: '100vh' }}>
      <Nav onLogout={handleLogout} isLoggedIn={isLoggedIn} />
      <Heading_Sec />
      <FaceDetect setSong={setSong} onDetectAttempt={handleDetectAttempt} />
      <MoodSongs song={song} />
    </div>
  )
}

export default App