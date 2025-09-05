import './App.css'
import React, { useState, useEffect } from 'react';  //invoke usestate/useEffect (for axios) and importing react
import axios from 'axios';
import TopSpots from './TopSpots';

function App() {
  
const [topspots, setTopspots] = useState([]);   //setState for TopSpots

  useEffect(() => {    // fetching data
    axios
      .get('https://ccc.helloworldbox.com/items/top_spots')
      .then(response => response.data.data)
      .then(data => setTopspots(data));   //setState for Topspots
  }, []);



  return (
    <>
  <div className="background">
    <h1>San Diego Top Spots</h1>
    <p><strong>A list of the top 30 places to see in San Diego, California</strong></p>
  </div>
  <TopSpots spots={topspots} />
  </>
  )
}

export default App;

