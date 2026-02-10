import { Routes, Route } from "react-router-dom";
import Welcome from "./pages/Welcome";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import ProtectedRoute from "./components/ProtectedRoute";
import Header from "./components/Header";
import "./App.css"

export default function App() {
  return (
    <>
    <Header />
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />


        <Route
          path="/shop"
          element={
          <ProtectedRoute>
          <Shop />
          </ProtectedRoute>
          }
          />

        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}