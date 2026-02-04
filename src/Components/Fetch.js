const { useState, useEffect } = require("react");

function Fetch(){
    const [data,upData] = useState([]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/todos')
          .then(res => res.json())
          .then(json => upData(json));
    }, []);

    return(
        <>
        {data.map(item => (
            <p key={item.id}>{item.id}</p>
        ))}
        </>
    )
}
export default Fetch