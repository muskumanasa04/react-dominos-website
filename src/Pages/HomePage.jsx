import React from 'react';
import { Link } from 'react-router-dom';
import "./HomePage.css";

const HomePage = () => {
  const promos = [
    {
      id: 1,
      title: "Buy 1 Get 1 Free",
      tag: "EVERYDAY VALUE",
      img: "https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 2,
      title: "Flat 40% Discount",
      tag: "NEW USER ONLY",
      img: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 3,
      title: "Free Choco Lava",
      tag: "MEAL COMBOS",
      img: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <div className="home-container">
      <section className="hero">
        <h1>UNLIMITED HAPPINESS</h1>
        <p>Any 2 Medium Hand Tossed Pizzas starting at $10 each!</p>
        <Link to="/menu" className="btn-white">
          EXPLORE MENU
        </Link>
      </section>

  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem', marginTop: '4rem' }}>
          <h2 style={{ 
            fontSize: '2.5rem',      
            textAlign: 'center',      
            width: '100%',            
            marginTop: '0px', 
            marginBottom:'0px',       
            color:'black',        
            fontWeight: '800'         
          }}>
            Exclusive Deals
  </h2></div>


<section className="promo-section" style={{ display: 'flex', flexDirection: 'row', gap: '10px', overflowX: 'auto', paddingBottom: '10px' }}>
  {promos.map((promo) => (
    <div key={promo.id} className="promo-card" style={{ flex: '0 0 280px' }}> 
      <img 
        src={promo.img} 
        alt={promo.title} 
        style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '12px' }} 
      />
      
      <div className="promo-content" style={{ padding: '10px 0', textAlign: 'center' }}>
  <span 
    className="promo-tag" 
    style={{ 
      background: '#e31837', 
      color: 'white', 
      padding: '2px 8px', 
      fontSize: '0.7rem', 
      borderRadius: '4px',
      display: 'inline-block' 
    }}
  >
    {promo.tag}
  </span>
  <h4 style={{ margin: '8px 0', fontSize: '1rem', textAlign: 'center' }}>
    {promo.title}
  </h4>
</div>
    </div>
  ))}
</section>



<h2 style={{ textAlign: 'center', marginTop: '40px' }}>Why Order From Us?</h2>
<section className="features-grid">
  <div className="feature-card">
    <img 
src="https://cdn-icons-png.flaticon.com/512/709/709790.png"      alt="Delivery" 
      className="feature-icon" 
      style={{ width: '60px' }} 
    />
    <h3>30 Minute Delivery</h3>
    <p>If we're late, your pizza is on us. Hot and fresh at your door.</p>
  </div>

  <div className="feature-card">
    <img 
      src="https://cdn-icons-png.flaticon.com/512/2913/2913564.png" 
      alt="Hygiene" 
      className="feature-icon" 
      style={{ width: '60px' }} 
    />
    <h3>Safe & Hygienic</h3>
    <p>100% contactless delivery and daily kitchen sanitization.</p>
  </div>

  <div className="feature-card">
    <img 
      src="https://cdn-icons-png.flaticon.com/512/3588/3588294.png" 
      alt="Late Night" 
      className="feature-icon" 
      style={{ width: '60px' }} 
    />
    <h3>Late Night Support</h3>
    <p>Satisfying your cravings until 3:00 AM every single day.</p>
  </div>
</section>
    </div>
  );
};

export default HomePage;