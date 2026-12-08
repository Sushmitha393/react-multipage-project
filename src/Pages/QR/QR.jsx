import React, { useState } from 'react'
import "./QR.css"

const QR = () => {
    const[display,setdisplay]=useState("none")
    const[value,setvalue]=useState("")
    const[url,seturl]=useState("")

    let img_url=`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${url}`

    let sub=()=>{
        if(value==""){
            alert("value cannot be empty")
        }
        else if(!isNaN(value)){
            alert("value cannot be number")
        }
        else{
            setdisplay("block")
            seturl(value)
        }
        setvalue("")

        setTimeout(() => {
             setdisplay("none")

            
        }, 5000);
    }

    
  return (
    <div>
        <div className="qr-container">
            <div className="items">
                <div className="inner">

                <input onChange={(e)=>setvalue(e.target.value)} type="text"  placeholder="Enter Value :"  value={value}/>
                <button onClick={sub}>submit</button>
               
                <img style={{display:display}} src={img_url} alt="loading" />
                </div>


            </div>
        </div>
      
    </div>
  )
}

export default QR
