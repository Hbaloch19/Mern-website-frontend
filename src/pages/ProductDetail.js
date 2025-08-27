import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
      } catch (err) {
        setError(err?.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <p>Loading product...</p>;
  if (error)   return <p style={{color: "crimson"}}>{error}</p>;
  if (!product) return <p>Not found</p>;

  return (
    <div>
      <h1>{product.name}</h1>
      <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: 24, alignItems: "start" }}>
        <img src={product.image} alt={product.name} style={{ width: 320, height: 320, objectFit: "cover", borderRadius: 8 }} />
        <div>
          <p><strong>Price:</strong> Rs. {product.price}</p>
          <p><strong>Category:</strong> {product.category}</p>
          <p style={{ marginTop: 12 }}>{product.description}</p>
          <button style={{ marginTop: 16, padding: "10px 14px", borderRadius: 6, cursor: "pointer" }}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
