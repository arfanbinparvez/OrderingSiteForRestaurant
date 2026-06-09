function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <h1>Lakeside Cafe</h1>

      <ul>
        <li>Home</li>
        <li>Menu</li>
        <li>Cart ({cartCount})</li>
      </ul>
    </nav>
  );
}

export default Navbar;