import { useRef, useState } from "react"

function StopWatch(){
    const[time,setTime]=useState(0);
    const timer=useRef(null);
    function Start(){
        if(timer.current==null){
            timer.current=setInterval(()=>{
                setTime((count)=>count+1)
            },1000);
        }
    }
    function Stop(){
        clearInterval(timer.current);
        timer.current=null;
    }
    function Reset(){
        clearInterval(timer);
        setTime(0);
    }
    return(
        <>
        <p>{time}</p>
        <button onClick={Start}>Start</button>
        <button onClick={Stop}>Stop</button>
        <button onClick={Reset}>Reset</button>
        </>
    )
}
export default StopWatch