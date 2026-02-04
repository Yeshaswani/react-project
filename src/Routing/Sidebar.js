function Sidebar({ setCategory }) {
  return (
    <div className="sidebar">
      <h3>Categories</h3>
      <ul>
        <li onClick={() => setCategory("Kids")}>Kids Wear</li>
        <li onClick={() => setCategory("Men")}>Men Wear</li>
        <li onClick={() => setCategory("Women")}>Women Wear</li>
        <li onClick={() => setCategory("Sports")}>Sports</li>
        <li onClick={() => setCategory("Footwear")}>Footwear</li>
      </ul>
    </div>
  );
}

export default Sidebar;

