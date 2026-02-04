import { useState } from "react"

function Button(){
    const[count,setCount]=useState(0);
    return(
        <>
        <p>{count}</p>
        <Button onClick={()=>setCount(count+1)}>Clickme</Button>
        </>
    )
}
export default Button