import { useNavigate } from "react-router-dom";
import menData from "./menData";

function Men() {
    const navigate = useNavigate();
  return (
    <div className="products">
      <h2>Men Wear</h2>

      <div className="card-box">
        {menData.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.image} alt={item.name} style={{width: "200px",height: "200px",objectFit: "cover"}} />

            <h4>{item.name}</h4>
            <p><b>Brand:</b> {item.brand}</p>
            <p><b>Price:</b> ₹{item.price}</p>
            <p><b>Sizes:</b> {item.sizes.join(", ")}</p>

            <button onClick={() => navigate(`/categories/mens/${item.id}`)}>Know More</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Men;
