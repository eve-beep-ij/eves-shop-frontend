import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-dark shop-navbar px-3 flex-wrap">
      <Link className="navbar-brand" to="/">
        Eves Shop
      </Link>

      <div className="d-flex flex-wrap align-items-center gap-3">
        <NavLink className="nav-link text-light" to="/products">
          Products
        </NavLink>

        <NavLink className="nav-link text-light" to="/cart">
          Cart
          {itemCount > 0 && <span className="badge bg-warning text-dark ms-1">{itemCount}</span>}
        </NavLink>

        {user ? (
          <>
            <NavLink className="nav-link text-light" to="/my-orders">
              My Orders
            </NavLink>
            <span className="text-light">Hi, {user.first_name || user.username}</span>
            <button className="btn btn-light btn-sm" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <>
            <NavLink className="nav-link text-light" to="/login">
              Login
            </NavLink>
            <NavLink className="nav-link text-light" to="/register">
              Register
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
}