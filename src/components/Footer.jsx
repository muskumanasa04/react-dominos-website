import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

const Footer = () => {
  const { isDarkMode } = useContext(ThemeContext);
  
  return (
    <footer className="main-footer"> {/* Use a unique class name */}
      <div className="footer-container">
        <div className="footer-column">
          <h4>Support</h4>
          <p>📞 1-800-DOMINOS</p>
          <p>✉️ help@dominos-replica.com</p>
        </div>
        <div className="footer-column">
          <h4>Legal</h4>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
        <div className="footer-column">
          <h4>Order Now</h4>
          <p>Download our App</p>
          <p>Exclusive Deals</p>
        </div>
      </div>
      <div className="footer-copyright">
        <p>© 2026 Domino's Replica. No rights reserved (Demo Project).</p>
      </div>
    </footer>
  );
};

export default Footer;