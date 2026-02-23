import React, { useState } from 'react';
import './ContactPage.css';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}! Your message has been sent to Domino's support.`);
    setFormData({ name: '', email: '', message: '' }); 
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="contact-container">
      <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', color: 'black' }}>Contact Us</h1>
        <p style={{ opacity: 0.7 }}>We're here to help with your pizza experience.</p>
      </header>

      <div className="contact-grid">
        <div className="contact-image-section">
          <img 
            src="https://www.shutterstock.com/image-photo/contact-us-mockup-happy-consultant-260nw-2254957579.jpg" 
            alt="Customer Support" 
            className="support-main-img"
          />
          
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input 
              type="text" 
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe" 
              required 
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com" 
              required 
            />
          </div>

          <div className="form-group">
            <label>How can we help?</label>
            <textarea 
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="..." 
              required
            ></textarea>
          </div>

          <button type="submit" className="login-btn1" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', width: '100%' }}>
             SEND MESSAGE
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;