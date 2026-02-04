import { useParams, useNavigate } from "react-router-dom";
import womenData from "./womenData";

function WomenDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = womenData.find(
    (item) => item.id === parseInt(id)
  );

  if (!product) {
    return <h2>Product not found</h2>;
  }

  return (
    <div className="details-container">

      <button onClick={() => navigate(-1)}>⬅ Back</button>

      <div className="details-card">
        <img src={product.image} alt={product.name} />

        <div className="details-info">
          <h2>{product.name}</h2>
          <p><b>Brand:</b> {product.brand}</p>
          <p><b>Price:</b> ₹{product.price}</p>
          <p><b>Available Sizes:</b> {product.sizes.join(", ")}</p>

          <h4>Description</h4>
          <p>{product.description}</p>

          <h4>Product Details</h4>
          <ul>
            <li>Material: Cotton / Silk Blend</li>
            <li>Fit: Regular / Flared</li>
            <li>Occasion: Casual & Party Wear</li>
            <li>Care: Hand Wash / Machine Wash</li>
          </ul>

          <button className="cart-btn">Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

export default WomenDetails;
