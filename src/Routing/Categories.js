import { Link,Outlet } from "react-router-dom"

function Categories() {
  return (
    <div style={{ display: "flex" }}>

      <div style={{ width: "220px", padding: "15px", borderRight: "1px solid #ccc" }}>
        <h3>Categories</h3>

        <ul style={{ listStyle: "none", padding: 0 }}>
          <li style={{ marginBottom: "10px" }}>
            <Link to="kids">Kids Wear</Link>
          </li>
          <li style={{ marginBottom: "10px" }}>
            <Link to="men">Men Wear</Link>
          </li>
          <li>
            <Link to="women">Women Wear</Link>
          </li>
        </ul>
      </div>

      <div style={{ padding: "20px", flex: 1 }}>
        <Outlet />
      </div>

    </div>
  );
}
export default Categories
