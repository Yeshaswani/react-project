const { useState } = require("react");

function PrintMessage(){
    const[msg,setMsg]=useState("");
    function Message(){
        setMsg("Login Successful")
    }
    setTimeout(()=>{
        setMsg("")
    },2000);

    const [val,setVal]=useState("");
    function value(){
        setVal("Hello welcome to the class")
    }
    function hide(){
        setVal("");
    }
    
    return(
        <>
        <button onClick={Message}>LOGIN</button>
        <button onClick={()=>setMsg(msg+ "Login Successful")}>LOGIN</button>
        <p>{msg}</p>

        <button onClick={value}>Show</button>
        <button onClick={hide}>Hide</button>
        <h2 style={{color:'red'}}>{val}</h2>
        </>
    )
}
export default PrintMessage
