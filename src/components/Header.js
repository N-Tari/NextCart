import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="header">
      <div className="header-left">
        <h1 className="shop-name" onClick={() => navigate("/")}>
          NextCart
        </h1>
      </div>

      <div className="header-right">
        {!user ? (
          <>
            <Link to="/login" className="btn">
              Sign In
            </Link>
            <Link to="/register" className="btn btn-outline">
              Sign Up
            </Link>
          </>
        ) : (
          <>
            <Link to="/shop" className="btn">
              Shop
            </Link>
            <Link to="/cart" className="btn btn-outline">
              Cart
            </Link>
            <button className="btn btn-logout" onClick={logout}>
              Logout
            </button>
          </>
        )}
      </div>
    </header>
  );
}
