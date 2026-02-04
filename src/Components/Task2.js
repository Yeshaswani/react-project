import { useState } from "react";

function Task2(){
//     const [seconds, setSeconds] = useState(0);
//   const [running, setRunning] = useState(false);

//   useState(() => {
//     let timer;
//     if (running) {
//       timer = setInterval(() => {
//         setSeconds(sec => sec + 1);
//       }, 1000);
//     }
//     return () => clearInterval(timer);
//   }, [running]);
//   return(
//     <>
//      <h2>Stopwatch</h2>
//       <h3>{seconds} seconds</h3>
//       <button onClick={() => setRunning(true)}>Start</button>
//       <button onClick={() => setRunning(false)}>Stop</button>
//       <button onClick={() => setSeconds(0)}>Reset</button>
//     </>
//   )

   const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("");
  const [show, setShow] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShow(true);
  };
  return(
    <>
     <h2>4. User Form</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        /><br /><br />

        <input
          type="number"
          placeholder="Age"
          onChange={(e) => setAge(e.target.value)}
        /><br /><br />

        <input
          placeholder="Address"
          onChange={(e) => setAddress(e.target.value)}
        /><br /><br />

        <button type="submit">Submit</button>
      </form>

      {show && (
        <div>
          <h3>Entered Details</h3>
          <p>Name: {name}</p>
          <p>Age: {age}</p>
          <p>Address: {address}</p>
        </div>
      )}
    </>

  )

}
export default Task2