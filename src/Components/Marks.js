function Marks(props){
    const marks=props.marks
    if(marks >=80 && marks <=100){
        return <h1>A Grade</h1>
    }
    else if(marks >=60 && marks <=80){
        return <h1>B Grade</h1>
    }
    else if(marks >=40 && marks <=60){
        return <h1>C Grade</h1>
    }
    else{
        return <h1>Fail</h1>
    }
}
export default Marks