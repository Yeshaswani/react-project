import { useEffect, useState } from "react"

function Screensize(){
    const[width,setWidth]=useState(window.innerWidth);

    const handle = () => {setWidth(window.innerWidth)}

    useEffect(()=>{window.addEventListener("resize",handle)
        return () => {window.removeEventListener("resize",handle)}
    },[width]);

    return(
        <h1>{width}px</h1>
    )
}
export default Screensize