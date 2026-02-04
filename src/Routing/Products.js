const products = {
  Kids: ["Kids Shirt", "Kids Shoes", "Kids Dress"],
  Men: ["Men Shirt", "Men Jeans", "Men Shoes"],
  Women: ["Women Dress", "Women Bag", "Women Shoes"],
  Sports: ["Sports T-Shirt", "Bat", "Ball"],
  Footwear: ["Sneakers", "Sandals", "Boots"]
};

function Products({ category }) {
  return (
    <div className="products">
      <h2>{category} Products</h2>

      <div className="card-box">
        {products[category].map((item, index) => (
          <div className="card" key={index}>
            <div className="img">IMG</div>
            <h4>{item}</h4>
            <p>₹999</p>
            <button>Buy</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
