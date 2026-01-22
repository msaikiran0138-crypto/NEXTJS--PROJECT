export default function Header() {
  return (
    <header className="shop-navbar">
      <h2 className="shop-logo">ShopEase</h2>

      <div className="shop-links">
        <a href="/">Home</a>
        <a href="#">Men</a>
        <a href="#">Women</a>
        <a href="#">Contact</a>
      </div>

      <div className="shop-actions">
        <a href="/auth/login">Login</a>
        <a href="/auth/register">Signup</a>
      </div>
    </header>
  );
}
