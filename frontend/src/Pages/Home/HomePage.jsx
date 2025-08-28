import React, { useState } from 'react'
import './HomePage.css'
import Sidebar from '../../components/sidebar/Sidebar'
import Feed from '../../components/feed/Feed'
const HomePage = ({sidebar}) => {

  const [category,setCategory]=useState(0);

  return (
    <>
      <Sidebar sidebar={sidebar} category={category} setCategory={setCategory}/>
      <div className={`container ${sidebar?"":`large-container`}`}>
        <Feed category={category}/>
      </div>
    </>
  )
}

export default HomePage