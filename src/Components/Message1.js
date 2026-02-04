import React from 'react';
function Message1() {
    // let person={id:2,name:'Sai',mobile:12342141323,address:'srnagar'}
    // let a=[2,3,4,6,5];
    
    let b=[
        let p1={id:1,name:'sai',mobile:123214325,address:'srnagar'}
        let p2={id:1,name:'lally',mobile:123214325,address:'ameer'}
        let p3={id:1,name:'mouni',mobile:123214325,address:'jubiles'}
    ];
    return(
        <tr>
            {
                b.map((value,index)=>
                  (
                    <li {index}>{value}</li>
                  )
                )
            }
        </tr>
    )
    {/* <p>Person id:{person.id}</p>
    <p>Person name is:{person.name}</p> */}

    // return(
    // <ol>
    //    {
    //    a.map((value,index)=>
    //         (
    //             <li key={index}>{value}</li>
    //         )
    //     )
    //    }
    // </ol>
    // ); 



}

export default Message1