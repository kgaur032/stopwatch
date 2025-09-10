import React, { useEffect, useRef } from "react"
import {useState} from "react";
import "./style.css";


function Stopwatch(){

  const [time,setTime] = useState(0);
  const stopwatchRef = useRef(0);
  const intervalRef = useRef(null);

  
  function handleStart(){
    
    clearInterval(intervalRef.current)

    if(time===0){
      stopwatchRef.current = new Date().getTime();
    }
    else{
      stopwatchRef.current = new Date().getTime()-time;
    }

    intervalRef.current = setInterval(()=>{
      setTime(new Date().getTime()-stopwatchRef.current);
    },10)
  }


  function formatTime(){

    const ms = (Math.floor((time % 1000) / 10)).toString().padStart(2,"0");           // 0–99
    const s = (Math.floor((time / 1000) % 60)).toString().padStart(2,"0");             // 0–59
    const m = (Math.floor((time / (1000 * 60)) % 60)).toString().padStart(2,"0");      // 0–59
    const h = (Math.floor(time / (1000 * 60 * 60))).toString().padStart(2,"0");  

    return `${h}:${m}:${s}:${ms}`;

  }

  function handlePause(){
    clearInterval(intervalRef.current)
  }

  function handleReset(){
    setTime(0);
    clearInterval(intervalRef.current)
  }

  useEffect(()=>{
    return ()=> clearInterval(intervalRef.current)
  },[])

  return (
    <div className="stopwatch">
      <span className="time">{formatTime()}</span>
      <div>
        <button onClick={handleStart}>Start</button>
        <button onClick={handlePause}>Pause</button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
}

export default Stopwatch;