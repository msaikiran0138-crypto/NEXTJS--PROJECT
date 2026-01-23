"use client";
 
import { useState } from "react";
 
export default function ProductCard({ product }) {
  const [wishlisted, setWishlisted] = useState(false);
 
  return (
    <div className={`product-card ${!product.inStock ? "out-stock" : ""}`}>
      {/* Wishlist */}
      <span
        className={`wishlist ${wishlisted ? "active" : ""}`}
        onClick={() => setWishlisted(!wishlisted)}
      >
        ♥
      </span>
 
      {!product.inStock && <div className="stock-label">Out of Stock</div>}
 
      <img src={product.images[0]} alt={product.name} />
 
 
      <h4>{product.name}</h4>
      <p className="price">₹{product.price}</p>
      <p className="rating">⭐ {product.rating}</p>
      <button className="add-to-cart" disabled={!product.inStock}>Add to Cart</button>
    </div>
  );
}
 