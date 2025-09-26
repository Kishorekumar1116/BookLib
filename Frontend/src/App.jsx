import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Checkout from "./pages/Checkout";
import AdminDashboard from "./pages/AdminDashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Footer from "./components/footer";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


function App() {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);

  const handleAddToCart = (book) => {
    setCart([...cart, book]);
  };

  const handleLogout = () => {
    setUser(null);
    setCart([]);
  };

  return (
    <Router>
      <Navbar user={user} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Home onAddToCart={handleAddToCart} />} />
        <Route path="/checkout" element={<Checkout cart={cart} />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/signup" element={<Signup setUser={setUser} />} />
      </Routes>
      <Footer />
    </Router>
  
  );
}

export default App;
