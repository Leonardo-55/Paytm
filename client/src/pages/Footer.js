import React from "react";
import { Link } from "react-router-dom";
import "./footer.css"; // optional, for custom styles

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="fp-footer">
      <div className="fp-footer-top">
        <div className="fp-footer-brand">
          <h3>PAY GATE WALLET</h3>
          <p>Simple. Secure. Fast payments.</p>
        </div>

        <div className="fp-footer-links">
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/transaction">Send Money</Link></li>
              <li><Link to="/transactions/history">Transaction History</Link></li>
              <li><Link to="/profile">Profile</Link></li>
            </ul>
          </div>

          <div>
            <h4>Support</h4>
            <ul>
              <li><Link to="/help">Help Center</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/terms">Terms &amp; Conditions</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="fp-footer-bottom">
        <span>© {year} FastPay. All rights reserved.</span>
      </div>
    </footer>
  );
}