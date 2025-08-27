import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Navbar.css";

export default function Navbar() {
  const { cartItems } = useCart();

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">Haphix📷</Link>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>

        {/* 👇 Cart icon wrapper */}
        <Link to="/cart" className="cart-link">
          <span className="cart-icon">
            🛒
            <span className="cart-count">{cartItems.length}</span>
          </span>
          Cart
        </Link>
      </div>
    </nav>
  );
}
