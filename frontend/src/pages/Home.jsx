import React from 'react'
import Navbar from '../components/Navbar'
import Sidebar from "../components/Sidebar";
import axios from "axios";


const Home = () => {
  return (
    <div>
        <Navbar/>
        <Sidebar/>
    </div>
  )
}

export default Home