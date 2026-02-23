import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import LoginPage from "./Pages/LoginPage";
import HomePage from "./Pages/HomePage";
import MenuPage from "./Pages/MenuPage";
import CartPage from "./Pages/CartPage";
import ContactPage from "./Pages/ContactPage";
import DeliveryPage from "./Pages/DeliveryPage";

import './App.css';

function App() {

  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);

  const addToCart = (item) => {
    const existingItem = cart.find(c => c.id === item.id);

    if (existingItem) {
      const updatedCart = cart.map(c =>
        c.id === item.id
          ? { ...c, quantity: c.quantity + 1 }
          : c
      );
      setCart(updatedCart);
    } else {
      setCart([
        ...cart,
        { ...item, quantity: 1 }
      ]);
    }
  };



  const removeFromCart = (id) => {
    const updatedCart = cart.filter(item => item.id !== id);
    setCart(updatedCart);
  };

  const increaseQty = (id) => {
    const updatedCart = cart.map(item =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
    setCart(updatedCart);
  };

  const decreaseQty = (id) => {
    const updatedCart = cart.map(item =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );
    setCart(updatedCart);
  };

  

  return (
    <ThemeProvider>
      <Router>
        <div className="main-layout">
          {user && <Navbar cartCount={cart.length} user={user} setUser={setUser} />}
          <main className="content-area">
            <Routes>
              <Route path="/" element={<LoginPage setUser={setUser} />} />
              <Route path="/home" element={user ? <HomePage /> : <Navigate to="/" />} />
              <Route path="/menu" element={user ? <MenuPage addToCart={addToCart} /> : <Navigate to="/" />} />
              {/* <Route path="/cart" element={user ? <CartPage cart={cart} removeFromCart={removeFromCart} increaseQty={increaseQty} decreaseQty={decreaseQty}/> : <Navigate to="/" />} /> */}
              <Route
  path="/cart"
  element={
    user ? (
      <CartPage
        cart={cart}
        setCart={setCart}               // ✅ Add this line
        removeFromCart={removeFromCart}
        increaseQty={increaseQty}
        decreaseQty={decreaseQty}
      />
    ) : (
      <Navigate to="/" />
    )
  }
/>

              <Route path="/contact" element={user ? <ContactPage /> : <Navigate to="/" />} />
              <Route path="/delivery" element={user ? <DeliveryPage /> : <Navigate to="/" />} />
            </Routes>
          </main>
          {user && <Footer />}
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;



