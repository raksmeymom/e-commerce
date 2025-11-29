import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { fetchProductById } from "../api";
import { CartContext } from "../contexts/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProductById(id)
      .then((p) => setProduct(p))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!product) return <p>Product not found.</p>;

  return (
    <div className="detail">
      <img src={product.image} alt={product.title} className="detail-img" />
      <div className="detail-body">
        <h1>{product.title}</h1>
        <p className="price">${product.price}</p>
        <p>{product.description}</p>
        <button className="btn" onClick={() => addToCart(product)}>
          Add to cart
        </button>
      </div>
    </div>
  );
}
