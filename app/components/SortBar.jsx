"use client";
 
export default function SortBar({ setSort }) {
  return (
    <select onChange={(e) => setSort(e.target.value)} className="sort">
      <option value="">Sort By</option>
      <option value="low">Price: Low to High</option>
      <option value="high">Price: High to Low</option>
      <option value="rating">Rating</option>
    </select>
  );
}
 