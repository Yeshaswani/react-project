import { useEffect, useState } from "react"

function Effect(){
    const[count,setCount]=useState(0);
    function Increment(){
        setCount(count+1);
    }
    useEffect(()=>{alert("page is loaded")})
    // useEffect(()=>{alert("page is loaded")},[])
    // useEffect(()=>{alert("page is loaded")},[count])
    return(
        <>
        <p>{count}</p>
        <button onClick={Increment}>Increment</button>
        </>
    )
}
export default Effect