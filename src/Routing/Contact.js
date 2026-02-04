import { Link, useNavigate } from "react-router-dom"

function Contact(){
    // const navigate=useNavigate();
    // function handle(){
    //     navigate("/home");
    // }
    return( 
        // <div>
        //    <h1>I am from Contact page</h1>
        //     {/* <button><Link to="/home">Go back</Link></button> */}
        //     {/* <button onClick={handle}>Go Back</button> */}
        // </div>

        <div className="page contact">
      <h1>Contact Us</h1>

      <div className="contact-box">
        <p><b>Email:</b> support@fashionstore.com</p>
        <p><b>Phone:</b> +91 98765 43210</p>
        <p><b>Address:</b> Hyderabad, India</p>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message"></textarea>
          <button>Send Message</button>
        </form>
      </div>
    </div>
    )
}
export default Contact