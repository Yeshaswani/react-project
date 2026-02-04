import React, { useState } from "react";
import UserTable from "./Components/UserTable";
import Properties from "./Components/Properties";
import Card from "./Components/Card";
import Details from "./Components/Details";
import WithDistraction from "./Components/WithDistraction";
import ClassProps from "./Components/ClassProps";
import Message2 from "./Components/Message2";
import Marks from "./Components/Marks";
import Button from "./Components/Button";
import ShowHide from "./Components/ShowHide";
import Counter from "./Components/Counter";
import PrintMessage from "./Components/PrintMessage";
import Task1 from "./Components/Task1";
import Task2 from "./Components/Task2";
import StopWatch from "./Components/StopWatch";
import Effect from "./Components/Effect";
import Screensize from "./Components/Screensize";
import Fetch from "./Components/Fetch";
import Navbar from "./Routing/Navbar";
import { Route, Routes } from "react-router-dom";
import About from "./Routing/About";
import Service from "./Routing/Service";
import Contact from "./Routing/Contact";
import Home from "./Routing/Home";
import { BrowserRouter } from "react-router-dom";
import ErroPage from "./Routing/ErrorPage";
import QuizzApp from "./Components/QuizzApp";
import HomeService from "./Routing/HomeService";
import OfficeService from "./Routing/OfficeService";
import User from "./Routing/User";
import KnowMore from "./Routing/KnowMore";
import Categories from "./Routing/Categories";
import Sidebar from "./Routing/Sidebar";
import CategoryPage from "./Routing/Kids";
import Kids from "./Routing/Kids";
import Men from "./Routing/Men";
import Women from "./Routing/Women";
import KidsDetails from "./Routing/KidsDetails";
import MenDetails from "./Routing/MenDetails";
import WomenDetails from "./Routing/WomenDetails";


function App(){
    // return(
    //     <>
    //     <UserTable/>
    //     </>
    // );

    // let a=[2,3,4,55,43];
    // // let name="sai";
    // return(
    //     <>
    //     <Properties arr={a}/>
    //     {/* <Properties name={name} age={22}/>
    //     <Properties name="lally" age={20}/>
    //     <Properties name="vyshu" age={25}/> */}
    //     </>
    // );

    // return(
    //     <Card/>
    // )
    
    // let person={name:"sai",age:21}
    // return(
    //     <Details arr={person}/>
    // )

    // let person={name:"lally",age:20}
    // return(
    //     <WithDistraction name={person.name} age={person.age}/>
    // )
    
    // let name="vyshu"
    // return(
    //     // <ClassProps arr={name}/>
    //     <ClassProps name="sai" age={21}/>
    // )

    // let variable=true
    // return(
    //     <Message2 val={variable}/>
    // )

    // let marks = Number(prompt("Enter marks: "));
    // return(
    //     <Marks marks={marks}/>
    // )

    // return(
    //     <Counter/>
    // )

    // return(
    //     <PrintMessage/>
    // )

    // return(
    //     <ShowHide/>
    // )

    // return(
    //     <Task1/>
    // )

    // return(
    //     <Task2/>
    // )

    // return(
    //     <StopWatch/>
    // )

    // return(
    //     <Effect/>
    // )

    // return(
    //     <Screensize/>
    // )

    // return(
    //     <Fetch/>
    // )
    
//      const toggleSidebar = () => {
//     setShowSidebar(!showSidebar);
//   };
//     const [showSidebar, setShowSidebar] = useState(false);
    return(
        <div className="App">
            <BrowserRouter>
            {/* <Navbar toggleSidebar={toggleSidebar} />
            {showSidebar && <Sidebar closeSidebar={() => setShowSidebar(false)} />} */}
             <Navbar/>
            <Routes>
                <Route path="/home" element={<Home/>}></Route>
                <Route path="/about" element={<About/>}></Route>
                {/* <Route path="/service" element={<Service/>}>
                <Route path="homeservice" element={<HomeService/>}></Route>
                <Route path="officeservice" element={<OfficeService/>}></Route>
                </Route> */}
                {/* <Route path="/categories" element={<Categories/>}>
                <Route path="kids" element={<Kids />} /> */}
                <Route path="/categories" element={<Categories />}>
                <Route path="kids" element={<Kids />} />
                <Route path="/categories/kids/:id" element={<KidsDetails />} />
                <Route path="men" element={<Men />} />
                <Route path="/categories/mens/:id" element={<MenDetails />} />
                <Route path="women" element={<Women />} />
                <Route path="/categories/womens/:id" element={<WomenDetails />} />
        {/* later you can add men & women */}
        {/* <Route path="/men" element={<MenPage />} /> */}
        {/* <Route path="/women" element={<WomenPage />} /> */}
                {/* <Route path="sidebar" element={<Sidebar/>}></Route> */}
                </Route>
                <Route path="/contact" element={<Contact/>}></Route>
                {/* <Route path="/*" element={<ErroPage/>}></Route>
                <Route path="/user" element={<User/>}></Route>
                <Route path="/user/:id" element={<KnowMore/>}></Route> */}
            </Routes>
            </BrowserRouter>
        </div>
    )

    // return(
    //     <QuizzApp/>
    // )

}

export default App