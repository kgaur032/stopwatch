import React, { useState } from "react"
import { useEffect } from "react";
import "./style.css"


const Dt = new Date();

function DigitalClock(){
    const [count,setCount] = useState(0)

    useEffect(()=>{
      const interval = setInterval(()=>{
           setCount(count=>count+1)
        },1000)

       // clean up function 
      return ()=>{
        clearInterval(interval);
      }

    },[])
      
    return (
        <div>
        {new Date().toLocaleTimeString()}
        </div>
    )
}

export default DigitalClock