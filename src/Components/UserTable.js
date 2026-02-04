import img from '../Images/Image-1.jpg';
import './UserTable.css';

function UserTable(){

    // let styling={
    //     color:"red",
    //     fontSize:"40px"
    // }

    let arr=[{id:123,name:"sai",age:22,image:img},{id:231,name:"lally",age:22,image:img}]
    return(
        <table border={2}>
            <tr>
                <th>id</th>
                <th style={{color:"blue"}}>name</th>
                <th>age</th>
                <th>image</th>
            </tr>
            {
                arr.map((value,index)=>(
                    <tr key={index}>
                        <td>{value.id}</td>
                        <td id="nametag">{value.name}</td>
                        <td>{value.age}</td>
                        <td><img src={value.image} height={"200px"} width={"200px"}/></td>
                    </tr>
                ))
            }
        </table>
    );
}
export default UserTable