import React, { useState } from 'react'
import FaceDetect from './components/FacialDetect'
import Nav from './components/Nav'
import Heading_Sec from './components/Heading_Sec'
import MoodSongs from './components/MoodSongs'

const App = () => {
  const [song, setSong] = useState([
    ]);
  return (
    <div>
    <Nav/>
    <Heading_Sec/>
     <FaceDetect setSong={setSong}/>
    <MoodSongs song={song}/>
    </div>
  )
}

export default App