import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cartItems, removeFromCart } = useCart();
  const navigate = useNavigate();

  if (!cartItems || cartItems.length === 0) {
    return <h2 style={{ padding: 20 }}>Your cart is empty 🛒</h2>;
  }

  // ✅ total price calculate (safe check)
  const total = cartItems.reduce(
    (acc, item) =>
      acc + ((item?.productId?.price || 0) * (item?.qty || 1)),
    0
  );

  return (
    <div style={{ padding: 20 }}>
      <h1>Your Cart</h1>
      <div style={{ display: "grid", gap: 16 }}>
        {cartItems.map((item) => (
          <div
            key={item._id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              border: "1px solid #ddd",
              borderRadius: 8,
              padding: 10,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
             <img
src={`http://localhost:5000${item?.productId?.image}`}

  alt={item?.productId?.name || "Product"}
  style={{
    width: 80,
    height: 80,
    objectFit: "cover",
    borderRadius: 6,
  }}
/>

              <div>
                <h3>{item?.productId?.name || "Unknown Product"}</h3>
                <p>Rs. {item?.productId?.price || 0}</p>
                <p>Qty: {item?.qty || 1}</p>
              </div>
            </div>

            <button
              onClick={() => removeFromCart(item._id)}
              style={{
                background: "crimson",
                color: "white",
                padding: "5px 10px",
                border: "none",
                borderRadius: 4,
                cursor: "pointer",
              }}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* ✅ total aur checkout button */}
      <div
        style={{
          marginTop: 20,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2>Total: Rs. {total}</h2>
        <button
          onClick={() => navigate("/checkout")}
          style={{
            background: "green",
            color: "white",
            padding: "10px 20px",
            border: "none",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}
