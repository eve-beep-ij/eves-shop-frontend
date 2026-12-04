
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import "./Navbar.css";

function CartIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="9" cy="20" r="1.5" />
      <circle cx="18" cy="20" r="1.5" />
      <path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 7H6" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <line x1="5" y1="5" x2="19" y2="19" />
      <line x1="19" y1="5" x2="5" y2="19" />
    </svg>
  );
}

export default function Navbar() {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/");
  };

  return (
    <nav className={`shop-navbar site-nav ${open ? "open" : ""}`}>
      <div className="site-nav-inner">
        <Link className="site-brand" to="/" onClick={closeMenu}>
          Eves Shop
        </Link>

        <div className="nav-links">
          <NavLink className="nav-link text-light" to="/" end onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink className="nav-link text-light" to="/products" onClick={closeMenu}>
            Shop
          </NavLink>
          <NavLink className="nav-link text-light" to="/about" onClick={closeMenu}>
            About us
          </NavLink>
          <NavLink className="nav-link text-light" to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>
        </div>

        <div className="nav-right">
          <NavLink
            className="nav-link text-light nav-cart"
            to="/cart"
            aria-label="Cart"
            onClick={closeMenu}
          >
            <CartIcon />
            {itemCount > 0 && (
              <span className="badge bg-warning text-dark ms-1">{itemCount}</span>
            )}
          </NavLink>

          <div className="nav-auth">
            {user ? (
              <>
                <NavLink className="nav-link text-light" to="/my-orders" onClick={closeMenu}>
                  My Orders
                </NavLink>
                <span className="text-light nav-hello">
                  Hi, {user.first_name || user.username}
                </span>
                <button className="btn btn-light btn-sm" onClick={handleLogout}>
                  Log out
                </button>
              </>
            ) : (
              <>
                <NavLink className="nav-link text-light" to="/login" onClick={closeMenu}>
                  Login
                </NavLink>
                <NavLink className="nav-link text-light" to="/register" onClick={closeMenu}>
                  Register
                </NavLink>
              </>
            )}
          </div>

          <button
            type="button"
            className="nav-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </nav>
  );
}