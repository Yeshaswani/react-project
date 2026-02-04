import { useNavigate } from "react-router-dom";
import womenData from "./womenData";

function Women() {
    const navigate = useNavigate();
  return (
    <div>
      <h2>Women Wear</h2>

      <div className="card-box">
        {womenData.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.image} alt={item.name} style={{width: "200px",height: "200px",objectFit: "cover"}} />
            <h4>{item.name}</h4>
            <p><b>Brand:</b> {item.brand}</p>
            <p><b>Price:</b> ₹{item.price}</p>
            <p><b>Sizes:</b> {item.sizes.join(", ")}</p>
            <button onClick={() => navigate(`/categories/womens/${item.id}`)}>Know More</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Women;
