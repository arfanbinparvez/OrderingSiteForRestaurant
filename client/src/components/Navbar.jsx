import { Link } from "react-router-dom";

function Navbar({ cartCount, onCartToggle }) {
  return (
    <nav className="navbar">
      <div className="brand">
        Lakeside <span>Cafe</span>
      </div>

      <ul>
        <li>
          <Link to="/">Menu</Link>
        </li>
        <li>
          <button onClick={onCartToggle} className="cart-btn">
            Cart <span className="cart-badge">{cartCount}</span>
          </button>
        </li>
        <li>
          <Link to="/admin">Admin</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
