import React from "react";
import '../CSS/Footer.css'; 

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        {/* Brand */}
        <div className="footer-brand">
          <div className="brand-name">EventHorizon</div>
          <p className="brand-description">
            The easiest way to discover and host events in your city. Join our
            community of event enthusiasts today.
          </p>

          
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h4>Quick Links</h4>
          <a href="#">About Us</a>
          <a href="#">Browse Events</a>
          <a href="#">Become an Organizer</a>
          <a href="#">Contact Support</a>
        </div>

        {/* Categories */}
        <div className="footer-column">
          <h4>Categories</h4>
          <a href="#">Music & Concerts</a>
          <a href="#">Business & Tech</a>
          <a href="#">Food & Drink</a>
          <a href="#">Sports & Fitness</a>
        </div>

        {/* Newsletter */}
        <div className="footer-column">
          <h4>Stay Updated</h4>
          <p className="newsletter-text">
            Subscribe to our newsletter to get the latest event news.
          </p>
          <form className="newsletter-form">
            <input
              type="email"
              placeholder="Your email address"
              required
            />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <span>© 2023 EventHorizon Inc. All rights reserved.</span>
        <div className="footer-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
