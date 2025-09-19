// ===================== components/common/Footer.js =====================
import React from "react";
import { Phone, MapPin, Clock } from "lucide-react";
import "./Footer.css"; // Import the CSS file

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Left Section */}
          <div>
            <h2>Contact Us</h2>
            
            <div className="contact-items">
              <div className="contact-item">
                <Phone className="text-orange-400" size={20} />
                <div className="contact-item-content">
                  <div className="label">Call Us</div>
                  <div className="text">+91 98765 43210</div>
                </div>
              </div>
              
              <div className="contact-item">
                <MapPin className="text-orange-400" size={20} />
                <div className="contact-item-content">
                  <div className="label">Delivery Areas</div>
                  <div className="text">All across Mumbai & Navi Mumbai</div>
                </div>
              </div>
              
              <div className="contact-item">
                <Clock className="text-orange-400" size={20} />
                <div className="contact-item-content">
                  <div className="label">Working Hours</div>
                  <div className="text">Daily 11 AM - 11 PM</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div>
            <h2>Follow the Taste</h2>
            <p className="footer-description">
              Stay updated with new items, offers, and Mumbai street food stories!
            </p>
            <div className="social-buttons">
              <button 
                className="social-btn social-btn--instagram"
                onClick={() => window.open('https://instagram.com', '_blank')}
                aria-label="Follow us on Instagram"
              >
                📱 Instagram
              </button>
              <button 
                className="social-btn social-btn--facebook"
                onClick={() => window.open('https://facebook.com', '_blank')}
                aria-label="Follow us on Facebook"
              >
                📘 Facebook
              </button>
              <button 
                className="social-btn social-btn--whatsapp"
                onClick={() => window.open('https://wa.me/919876543210', '_blank')}
                aria-label="Contact us on WhatsApp"
              >
                📞 WhatsApp
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <p>
            © 2024 WadaPav - Bringing authentic Mumbai street food to your doorstep
          </p>
        </div>
      </div>
    </footer>
  );
}