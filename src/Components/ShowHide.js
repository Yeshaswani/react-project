import { useState } from "react"

function ShowHide(){
    const[content,setContent]=useState("");
    const[btn,setbtn]=useState("");

    function btnfun(){
        if(btn == "Show"){
            setContent("Hello welcome to the class");
            setbtn("Hide");
        }
        else if(btn == "Hide"){
            setContent(" ")
            setbtn("Show");
        }
    }
    return(
        <>
        <button onClick={(btnfun)}>{btn}</button>
        <p>{content}</p>
        </>
    )
}
export default ShowHide