import React, { useState } from 'react'

import Navbar from './components/navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import HomePage from './Pages/Home/HomePage'
import VideoPage from './Pages/Video/VideoPage'
const App = () => {
  const [sidebar, setSidebar] = useState(true);
  return (
    <div>
      <Navbar setSidebar={setSidebar} />
      <Routes>
        <Route path='/' element={<HomePage sidebar={sidebar} />} />
        <Route path='/video/:categoryId/:videoId' element={<VideoPage />} />
      </Routes>
    </div>
  )
}

export default App