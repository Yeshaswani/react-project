import { useNavigate } from "react-router-dom";
import kidsData from "./kidsData";

function Kids() {
    const navigate = useNavigate();
  return (
    <div>
      <h2>Kids Wear</h2>

      <div className="card-box">
        {kidsData.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.image} alt={item.name} style={{width: "200px",height: "200px",objectFit: "cover"}} />

            <h4>{item.name}</h4>
            <p><b>Brand:</b> {item.brand}</p>
            <p><b>Price:</b> ₹{item.price}</p>
            <p><b>Sizes:</b> {item.sizes.join(", ")}</p>
        
            <button onClick={() => navigate(`/categories/kids/${item.id}`)}>Know More</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Kids;
