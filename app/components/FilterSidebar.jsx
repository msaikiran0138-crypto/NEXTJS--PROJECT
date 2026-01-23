"use client";
 
import { useState, useEffect } from "react";
 
export default function FilterSidebar({ setFilters }) {
  // Track selected filters
  const [price, setPrice] = useState([]);
  const [brands, setBrands] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [availability, setAvailability] = useState([]);
  const [attributes, setAttributes] = useState([]);
 
  // Update parent filters whenever any change
  useEffect(() => {
    setFilters({
      price,
      brands,
      ratings,
      availability,
      attributes,
    });
  }, [price, brands, ratings, availability, attributes]);
 
  // Helper to toggle checkbox selection
  const handleToggle = (value, arr, setArr) => {
    if (arr.includes(value)) {
      setArr(arr.filter((v) => v !== value));
    } else {
      setArr([...arr, value]);
    }
  };
 
  return (
    <aside className="filters">
      <h3>Filters</h3>
 
      {/* PRICE */}
      <div className="filter-group">
        <h4>Price</h4>
        <label>
          <input
            type="checkbox"
            onChange={() => handleToggle("under500", price, setPrice)}
            checked={price.includes("under500")}
          />
          Under ₹500
        </label>
        <label>
          <input
            type="checkbox"
            onChange={() => handleToggle("500-1000", price, setPrice)}
            checked={price.includes("500-1000")}
          />
          ₹500 - ₹1000
        </label>
        <label>
          <input
            type="checkbox"
            onChange={() => handleToggle("above1000", price, setPrice)}
            checked={price.includes("above1000")}
          />
          Above ₹1000
        </label>
        <label>
          <input
            type="checkbox"
            onChange={() => handleToggle("1000-5000", price, setPrice)}
            checked={price.includes("1000-5000")}
          />
          ₹1000 - ₹5000
        </label>
        <label>
          <input
            type="checkbox"
            onChange={() => handleToggle("above5000", price, setPrice)}
            checked={price.includes("above5000")}
          />
          Above ₹5000
        </label>
      </div>
 
      {/* BRAND */}
      <div className="filter-group">
        <h4>Brand</h4>
        {[
          "H&M", "Adidas", "Zara", "Levis", "Nike", "Puma", "Reebok", "Tommy Hilfiger",
          "Forever 21", "Fossil", "Ray-Ban", "Gucci", "Swarovski", "Pandora", "Claire's",
          "Herschel", "Clarks", "Birkenstock", "Timberland"
        ].map((b) => (
          <label key={b}>
            <input
              type="checkbox"
              onChange={() => handleToggle(b, brands, setBrands)}
              checked={brands.includes(b)}
            />
            {b}
          </label>
        ))}
      </div>
 
      {/* RATINGS */}
      <div className="filter-group">
        <h4>Ratings</h4>
        <label>
          <input
            type="checkbox"
            onChange={() => handleToggle("4", ratings, setRatings)}
            checked={ratings.includes("4")}
          />
          4⭐ & above
        </label>
        <label>
          <input
            type="checkbox"
            onChange={() => handleToggle("3.5", ratings, setRatings)}
            checked={ratings.includes("3.5")}
          />
          3.5⭐ & above
        </label>
      </div>
 
      {/* AVAILABILITY */}
      <div className="filter-group">
        <h4>Availability</h4>
        <label>
          <input
            type="checkbox"
            onChange={() => handleToggle("inStock", availability, setAvailability)}
            checked={availability.includes("inStock")}
          />
          In Stock
        </label>
        <label>
          <input
            type="checkbox"
            onChange={() => handleToggle("outOfStock", availability, setAvailability)}
            checked={availability.includes("outOfStock")}
          />
          Out of Stock
        </label>
      </div>
 
      {/* ATTRIBUTES */}
      <div className="filter-group">
        <h4>Attributes</h4>
        <label>
          <input
            type="checkbox"
            onChange={() => handleToggle("eco", attributes, setAttributes)}
            checked={attributes.includes("eco")}
          />
          Eco-Friendly
        </label>
        <label>
          <input
            type="checkbox"
            onChange={() => handleToggle("bestseller", attributes, setAttributes)}
            checked={attributes.includes("bestseller")}
          />
          Best Seller
        </label>
      </div>
    </aside>
  );
}