import { useState } from "react";

function Task1(){
//     const changeBg = (color) => {
//     document.body.style.backgroundColor = color;
//   };
//   return (
//     <div style={{ padding: "20px" }}>

//       <h2>Change Background</h2>
//       <button onClick={() => changeBg("lightblue")}>Blue</button>
//       <button onClick={() => changeBg("lightgreen")}>Green</button>
//     </div>  
// );

const [users, setUsers] = useState([]);

  const addUsers = () => {
    setUsers([
      { id: 1, name: "Ravi" },
      { id: 2, name: "Sita" },
      { id: 3, name: "Arjun" }
    ]);
  };

  const deleteAllUsers = () => {
    setUsers([]);
  };
  return(
    <>
   <h2>Users</h2>
      <button onClick={addUsers}>Add All Users</button>
      <button onClick={deleteAllUsers}>Delete All Users</button>

      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </>  
  );
}
export default Task1