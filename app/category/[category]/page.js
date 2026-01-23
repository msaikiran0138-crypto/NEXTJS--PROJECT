
 
"use client";
 
import { useState } from "react";
import { useParams } from "next/navigation";
import products from "@/app/data/products";
import ProductCard from "@/app/components/ProductCard";
import FilterSidebar from "@/app/components/FilterSidebar";
import SortBar from "@/app/components/SortBar";
 
export default function CategoryPage() {
  const params = useParams();
  const category = params.category;
 
  const [sort, setSort] = useState("");
  const [filters, setFilters] = useState({});
 
  //  Initialize filtered products based on category
  let filtered = products.filter(
    (p) => p.category.toLowerCase() == category.toLowerCase()
  );
 
  //  Apply price filter
  if (filters.price?.length > 0) {
    filtered = filtered.filter((p) =>
      filters.price.some((price) => {
        if (price === "under500") return p.price < 500;
        if (price === "500-1000") return p.price >= 500 && p.price <= 1000;
        if (price === "1000-5000") return p.price >= 1000 && p.price <= 5000;
        if (price === "above1000") return p.price > 1000;
        if (price === "above5000") return p.price > 5000;
        return false;
      })
    );
  }
 
  //  Brand filter
  if (filters.brands?.length > 0) {
    filtered = filtered.filter((p) => filters.brands.includes(p.brand));
  }
 
  // Ratings filter
  if (filters.ratings?.length > 0) {
    filtered = filtered.filter((p) =>
      filters.ratings.some((r) => p.rating >= parseFloat(r))
    );
  }
 
  // Availability filter
  if (filters.availability?.length > 0) {
    filtered = filtered.filter((p) => {
      if (filters.availability.includes("inStock") && p.inStock) return true;
      if (filters.availability.includes("outOfStock") && !p.inStock) return true;
      return false;
    });
  }
 
  // Attributes filter
  if (filters.attributes?.length > 0) {
    filtered = filtered.filter((p) => {
      if (filters.attributes.includes("eco") && p.eco) return true;
      if (filters.attributes.includes("bestseller") && p.bestseller) return true;
      return false;
    });
  }
 
  // Sorting
  if (sort === "low") filtered = filtered.sort((a, b) => a.price - b.price);
  if (sort === "high") filtered = filtered.sort((a, b) => b.price - a.price);
  if (sort === "rating") filtered = filtered.sort((a, b) => b.rating - a.rating);
 
  return (
    <>
      <div className="header">
        <h2>{category.toUpperCase()}</h2>
        <SortBar setSort={setSort} />
      </div>
 
      <div className="layout">
        <FilterSidebar setFilters={setFilters} />
 
        <div className="products">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </>
  );
}
 