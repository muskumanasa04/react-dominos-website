import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import './DeliveryPage.css';

const DeliveryPage = () => {
  const { isDarkMode } = useContext(ThemeContext);

  return (
    <div className="delivery-split-screen">
      <div className="delivery-map-wrapper">
        <iframe
          title="Delivery Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937611493!2d-73.98731968459391!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480293%3A0x5117bd5483058a60!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1647201050000!5m2!1sen!2sus"
          width="100%"
          height="100%"
          style={{ 
            border: 0, 
            filter: isDarkMode ? 'invert(90%) hue-rotate(180deg) brightness(0.9)' : 'none' 
          }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>

      <div className="delivery-info-side">
        <div className="support-card">
          <div className="support-text-content">
            <h2 className="support-title">We are Here to Help</h2>
            <p className="support-description">
              Have any questions about our Domino's services or orders? 
              Our friendly support team is ready to assist you. 
              Reach out anytime — we're just a message away!
            </p>

            <div className="contact-details">
              <h3>Contact Us</h3>
              <div className="contact-row">
                <div>
                  <strong>Email</strong>
                  <p>support@dominosclone.com</p>
                </div>
              </div>
              <div className="contact-row">
                <div>
                  <strong>Phone</strong>
                  <p>+1234567890</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="sidebar-footer">
          <p>© 2026 Domino's Clone | Built with React</p>
        </div>
      </div>
    </div>
  );
};

export default DeliveryPage;