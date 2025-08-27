import { useState } from "react";
import { useCart } from "../context/CartContext";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cartItems } = useCart();
  const navigate = useNavigate();

  const [shippingInfo, setShippingInfo] = useState({
    name: "",
    address: "",
    city: "",
    phone: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("COD");

  // total price calculate
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.productId.price * item.qty,
    0
  );

  const handleChange = (e) => {
    setShippingInfo({ ...shippingInfo, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let transactionId = null;

      if (paymentMethod === "COD") {
        // COD me auto ID ban jaye
        transactionId = "COD-" + Date.now();
      } else {
        // JazzCash/Easypaisa/Card me user se dummy txn ID
        transactionId = prompt(`Please enter your ${paymentMethod} Transaction ID:`);

        if (!transactionId) {
          alert("⚠️ Transaction ID is required!");
          return;
        }
      }

      const { data } = await api.post("/orders", {
        items: cartItems.map((item) => ({
          productId: item.productId._id,
          qty: item.qty,
        })),
        shippingInfo,
        paymentMethod,
        totalPrice,
        transactionId, // 👈 ye backend ko bhejna hai
      });

      alert("✅ Order placed successfully!");
      navigate("/"); // home page redirect
    } catch (error) {
      console.error("Order failed:", error.message);
      alert("❌ Something went wrong placing the order!");
    }
  };

  if (cartItems.length === 0) {
    return <h2 style={{ padding: 20 }}>Your cart is empty 🛒</h2>;
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Checkout</h1>
      <form
        onSubmit={handleSubmit}
        style={{ display: "grid", gap: 12, maxWidth: 400 }}
      >
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={shippingInfo.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="address"
          placeholder="Address"
          value={shippingInfo.address}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="city"
          placeholder="City"
          value={shippingInfo.city}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={shippingInfo.phone}
          onChange={handleChange}
          required
        />

        {/* payment options */}
        <select
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
        >
          <option value="COD">Cash on Delivery</option>
          <option value="Card">Card</option>
          <option value="JazzCash">JazzCash</option>
          <option value="Easypaisa">Easypaisa</option>
        </select>

        <h3>Total: Rs. {totalPrice}</h3>

        <button
          type="submit"
          style={{
            background: "green",
            color: "white",
            padding: "10px",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
          }}
        >
          Place Order
        </button>
      </form>
    </div>
  );
}
