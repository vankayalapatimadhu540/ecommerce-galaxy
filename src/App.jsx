import { Routes, Route, useNavigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Store from "./pages/Store";
import "./index.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">

      <div className="glass">

        <h1 className="title">
          E-Commerce Galaxy 🌌
        </h1>

        <p className="subtitle">
          Futuristic Shopping Experience ✨
        </p>

        <div className="btn-group">

          <button
            className="btn"
            onClick={() => navigate("/login")}
          >
            🔐 Login
          </button>

          <button
            className="btn"
            onClick={() => navigate("/register")}
          >
            📝 Register
          </button>

          <button
            className="btn"
            onClick={() => navigate("/store")}
          >
            🛍️ Enter Store
          </button>

        </div>

      </div>

    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/store" element={<Store />} />
    </Routes>
  );
}