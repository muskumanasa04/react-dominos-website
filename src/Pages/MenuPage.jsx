import React, { useState, useEffect } from 'react';
import './MenuPage.css';

const MenuPage = ({ addToCart }) => {
  const [selectedPizza, setSelectedPizza] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);


  const sliderItems = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=1400",
    title: " Buy 1 Get 1 Free"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=1200",
    title: " Flat ₹100 OFF Today"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=1400",
    title: " Weekend Mega Deals"
  }
];


  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderItems.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const pizzaMenu = [
    { id: 1, name: "Margherita Pizza", description: "Classic cheesy Margherita pizza", price: 199, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600" },
    { id: 2, name: "Veggie Pizza", description: "Delightful combination of onion, capsicum, tomato & mushroom", price: 299, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600" },
    { id: 3, name: "Peppy Paneer", description: "Flavorful paneer, capsicum and spicy red pepper", price: 350, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600" },
    { id: 4, name: "Pepperoni Feast", description: "Classic pepperoni with extra cheese and secret herbs", price: 450, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600" },
    { id: 5, name: "Veggie Paradise", description: "Golden corn, black olives, capsicum & red paprika", price: 320, image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=600" },
    { id: 6, name: "Chicken Dominator", description: "Loaded with double pepper barbecue chicken & peri-peri chicken", price: 499, image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=600" },
    { id: 7, name: "Farmhouse", description: "Delightful combination of onion, capsicum, tomato & mushroom", price: 299, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600" },
    { id: 8, name: "Paneer Makhani", description: "Paneer with creamy makhani sauce", price: 380, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600" }
  ];

  return (
    <div className="menu-page">

      {/* 🔥 SLIDER ADDED HERE */}
      <div className="slider-container">
        <img
          src={sliderItems[currentSlide].image}
          alt="offer"
          className="slider-image"
        />
        <div className="slider-caption">
          {sliderItems[currentSlide].title}
        </div>
      </div>

      <div className="menu-header-section">
        <h2 className="menu-title"> Hot & Fresh Pizzas</h2>
        <p className="menu-subtitle">
          Choose from our best-selling range of hand-tossed crusts and premium toppings.
        </p>
      </div>      

      <div className="pizza-grid">
        {pizzaMenu.map((pizza) => (
          <div key={pizza.id} className="pizza-item-card">
            <div className="pizza-img-box">
              <img src={pizza.image} alt={pizza.name} />
            </div>

            <div className="pizza-text-box">
              <h3 className="pizza-title-text">{pizza.name}</h3>
              <p className="pizza-price-text">₹{pizza.price}</p>
              
              <div className="pizza-btns-row">
                <button className="btn-desc" onClick={() => setSelectedPizza(pizza)}>Description</button>
                <button className="btn-add-cart" onClick={() => addToCart(pizza)}>Add +</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedPizza && (
        <div className="pizza-modal-overlay" onClick={() => setSelectedPizza(null)}>
          <div className="pizza-modal-body" onClick={(e) => e.stopPropagation()}>
            <h3 style={{color: '#b71c1c'}}>{selectedPizza.name}</h3>
            <p style={{margin: '15px 0', color: '#333'}}>{selectedPizza.description}</p>
            <button className="btn-close-modal" onClick={() => setSelectedPizza(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuPage;




