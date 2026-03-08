import { Link } from "react-router-dom";

function Navbar({ cart }) {
  return (
    <div className="navbar">
      <h2>Ecommerce Store</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/cart">
          Cart 🛒 ({cart.length})
        </Link>
      </div>
    </div>
  );
}

export default Navbar;