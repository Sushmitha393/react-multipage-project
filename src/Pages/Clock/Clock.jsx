import React, { useEffect, useState } from "react";
import "./Clock.css";

const Clock = () => {
  let [time, settime] = useState(new Date());

  useEffect(() => {
    setInterval(() => {
      settime(new Date());
    }, 1000);
  }, []);


  return (
    <div>
       <div className="text">
      <h1>Clock</h1>
    </div>
    <div className="clock">
      <div className="c">
        <h1>{time.getHours()}  :</h1>
        <h1>{time.getMinutes()}  :</h1>
        <h1>{time.getSeconds()}</h1>
      </div>
    
    </div>
   
    </div>
    
    
  );
};

export default Clock;
