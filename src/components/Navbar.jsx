function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">LUXESTORE</div>

      <ul className="nav-links">
        <li>Home</li>
        <li>Shop</li>
        <li>Collections</li>
        <li>Deals</li>
        <li>Contact</li>
      </ul>

      <div className="nav-icons">
        <span>🔍</span>
        <span>🛒</span>
      </div>
    </nav>
  );
}

export default Navbar;