import { Link } from 'react-router-dom'
import './Navbar.css'

function Navbar(){
    return(
        <div class="navbar">
                <Link to="/home">Home</Link>
                <Link to="/about">About</Link>
                {/* <li><Link to="/service">Service</Link></li> */}
                <Link to="/categories">Categories</Link>
                <Link to="/contact">Contact</Link>
                {/* <li><Link to="/user">User</Link></li> */}
        </div>
        
    )
}
export default Navbar