import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Welcome() {
  const { user } = useAuth();

  return (
    <div
      className="welcome-page"
      style={{
        backgroundImage:
          "url('https://png.pngtree.com/background/20210710/original/pngtree-shopping-mall-supermarket-selection-merchandise-poster-background-material-picture-image_1048684.jpg')",
      }}
    >
      <div className="welcome-content">
        <h1>Welcome to NextCart</h1>
        <p>Find your favorite products at amazing prices!</p>

        {!user && (
          <div className="welcome-buttons">
            <Link to="/login" className="btn btn-lg">
              Sign In
            </Link>
            <Link to="/register" className="btn btn-lg btn-outline">
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
