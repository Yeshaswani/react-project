import React from "react";
import img from '../Images/Image-1.jpg'

function Card() {
  return (
    <div style={styles.card}>
      <img src={img}  height={"200px"} width={"200px"}/>
       <h3>React Card</h3>
      <p>This is a simple card created using ReactJS.</p>
      <button>Like</button>
       <button>UnLike</button>
    </div>
  );
}
//   function Card() {
//   return (
//      <div style={styles.card}>
//       <img src={img}  height={"200px"} width={"200px"}/>
//        <h3>React Card</h3>
//       <p>This is a simple card created using ReactJS.</p>
//       <button></button>
//     </div>
//   );
// }
const styles = {
  card: {
    width: "250px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    padding: "15px",
    textAlign: "center",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    margin: "10px"
  },
//   image: {
//     width: "100%",
//     borderRadius: "10px"
//   },
//   button: {
//     marginTop: "10px",
//     padding: "8px 12px",
//     border: "none",
//     backgroundColor: "#007bff",
//     color: "white",
//     borderRadius: "5px",
//     cursor: "pointer"
//   }
};


export default Card;
