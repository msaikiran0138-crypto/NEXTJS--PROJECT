import "./globals.css";
import Link from "next/link";
 
export default function HomePage() {
  return (
    <div className="shop-page">
 
      {/* NAVBAR */}
      <nav className="shop-navbar">
        <h2 className="shop-logo">Lifestyle</h2>
 
        {/* SEARCH BAR */}
        <div className="search-bar">
          <select>
            <option>All</option>
            <option>Men</option>
            <option>Women</option>
            <option>Accessories</option>
            <option>Footwear</option>
          </select>
          <input type="text" placeholder="Search products" />
          <button>🔍</button>
        </div>
 
        {/* LANGUAGE + CURRENCY + AUTH */}
        <div
          className="shop-actions"
          style={{ display: "flex", alignItems: "center", gap: "10px" }}
        >
          <select>
            <option>EN</option>
            <option>HI</option>
            <option>ES</option>
            <option>FR</option>
          </select>
 
          <select>
            <option>₹ INR</option>
            <option>$ USD</option>
            <option>€ EUR</option>
            <option>£ GBP</option>
          </select>
 
          <a href="/auth/login">Login</a>
          <a href="/auth/register">Signup</a>
        </div>
      </nav>
 
      {/*  HERO  */}
      <section className="hero-banner">
        <div className="hero-text">
          <h1>Upgrade Your Lifestyle</h1>
          <p>Trendy fashion and accessories for everyday style</p>
          <button>Shop Now</button>
        </div>
      </section>
 
      {/* CATEGORIES  */}
      <section className="categories">
        <h2>Shop by Category</h2>
        <div className="category-grid">
          <Link href="/category/men" className="cat-card">Men</Link>
          <Link href="/category/women" className="cat-card">Women</Link>
          <Link href="/category/accessories" className="cat-card">Accessories</Link>
          <Link href="/category/footwear" className="cat-card">Footwear</Link>
        </div>
      </section>
 
      {/* TRENDING PRODUCTS  */}
      <section className="trending-section">
        <h2>Trending Products</h2>
 
        <div className="product-grid">
          <div className="product-card">
            <img src="https://m.media-amazon.com/images/I/71J+kW4FFsL._SL1500_.jpg" />
            <h4>Smart Watch</h4>
            <p>₹ 4,499</p>
          </div>
 
         
          <div className="product-card">
            <img src="https://m.media-amazon.com/images/I/71GaH2nLQ6L._SY550_.jpg" />
            <h4>Lymio Hoodie</h4>
            <p>₹ 579</p>
          </div>
 
          <div className="product-card">
            <img src="https://m.media-amazon.com/images/I/71I53evweVL._SY550_.jpg" />
            <h4>Kurthi Set</h4>
            <p>₹ 815</p>
          </div>
        </div>
      </section>
 
      {/* OFFERS  */}
      <section>
        <h2>Offers & Deals</h2>
 
        <div className="offers">
          <div className="offer-card">
            <h3>Flat 50% Off</h3>
            <p>On selected mobiles</p>
          </div>
 
          <div className="offer-card">
            <h3>Buy 1 Get 1</h3>
            <p>Fashion accessories</p>
          </div>
 
          <div className="offer-card">
            <h3>Up to ₹300 Off</h3>
            <p>On electronics</p>
          </div>
        </div>
      </section>
 
      {/* BRANDS  */}
      <section>
        <h2>Our Brands</h2>
 
        <div className="brands">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFx4Np6FUx-QYQZOgKGDAY7_h9wT04uNW0qQ&s" />
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjNfikC9k9eTnCa0ZLnzhHZ1AwZwMojMyagQ&s" />
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjKbIN3KLj0X7kZTbw_BTSk5LG3tRXYQQoSg&s" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/6/61/Samsung_old_logo_before_year_2015.svg" />
        </div>
      </section>
 
      {/* TESTIMONIALS */}
      <section>
        <h2>What Our Customers Say</h2>
 
        <div className="testimonials">
          <p>"Amazing products and fast delivery!" – John</p>
          <p>"Great customer support and deals." – Arnav</p>
          <p>"Highly recommend this store." – Akhil</p>
        </div>
      </section>
 
      {/* NEWSLETTER */}
      <section className="newsletter">
        <h2>Subscribe to Our Newsletter</h2>
        <p>Get updates on latest offers, products, and deals</p>
 
        <form>
          <input type="email" placeholder="Enter your email" required />
          <button type="submit">Subscribe</button>
        </form>
      </section>
 
      {/* FOOTER  */}
      <footer className="shop-footer">
        <p>© 2026 Lifestyle Store | All rights reserved</p>
      </footer>
 
    </div>
  );
}
 
 