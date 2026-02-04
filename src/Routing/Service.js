import { Link, Outlet } from "react-router-dom"

function Service(){
    return(
        <div>
            <h1>I am from Service page</h1>
            <li><Link to="homeservice">HomeService</Link></li>
            <li><Link to="officeservice">OfficeService</Link></li>
            <Outlet/>
        </div>
    )
}
export default Service