import React from "react";
class ClassProps extends React.Component{
    render(props){
        let n=this.props.name;
        let a=this.props.age;
        return(
            // <h1>hello {this.props.arr}</h1>
            <>
            <h1>{n}</h1>
            <h1>{a}</h1>
            </>
        );
    }
}
export default ClassProps;