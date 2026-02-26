import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <NavLink className="navbar-brand" to="/">
          MyShop
        </NavLink>

        <div>
          <NavLink className="nav-link text-white d-inline me-3" to="/">
            Add Product
          </NavLink>
          <NavLink className="nav-link text-white d-inline" to="/product-list">
            Product List
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Header;