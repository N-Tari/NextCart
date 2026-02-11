import { useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";


export default function Welcome() {
  const { token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (token) {
      navigate("/shop"); 
    }
  }, [token, navigate]);

  return (
    <div className="welcome-page">
      
      <div className="welcome-content">
        <h1>Welcome to NextCart</h1>
        <div className="buttons">
          <Link to="/login" className="btn">Sign In</Link>
          <Link to="/register" className="btn">Sign Up</Link>
        </div>
      </div>
    </div>
  );
}
