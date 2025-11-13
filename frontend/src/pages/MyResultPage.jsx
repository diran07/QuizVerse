import React from 'react'
import Navbar from '../components/Navbar'
import MyResult from '../components/MyResult'
import axios from "axios";

const MyResultPage = () => {
  return (
    <div>
      <Navbar/>
      <MyResult/>
    </div>
  )
}

export default MyResultPage
