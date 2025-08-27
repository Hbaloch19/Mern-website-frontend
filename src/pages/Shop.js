import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useCart } from "../context/CartContext";
import "./Shop.css"; // 👈 styling alag file

export default function Shop() {
  const { addToCart } = useCart();

  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await api.get("/products");
        setProducts(data);
      } catch (err) {
        setError(err?.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return <p className="loading">Loading products...</p>;
  if (error)   return <p className="error">{error}</p>;

  return (
    <div className="shop-container">
      <h1 className="shop-title">🛍️ Our Products</h1>

      <div className="product-grid">
        {products.map((p) => (
          <div key={p._id} className="product-card">
            {/* 🔥 yahan image ka URL backend ke prefix ke sath */}
           <img 
  src={`http://localhost:5000${p.image}`} 
  alt={p.name} 
  className="product-img" 
/>

            <h3 className="product-name">{p.name}</h3>
            <p className="product-cat">{p.category}</p>
            <strong className="product-price">Rs. {p.price}</strong>

            <div className="product-actions">
              <Link to={`/product/${p._id}`} className="view-btn">
                View
              </Link>
              <button
                onClick={() => addToCart(p)}
                className="cart-btn"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
