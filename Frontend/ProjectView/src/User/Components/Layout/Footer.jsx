import {
  FaInstagram,
  FaGithub,
  FaLinkedinIn,
  FaXTwitter,
  FaEnvelope,
  FaPhone,
  FaLocationDot,
} from "react-icons/fa6";

import "../Styles/Footer.css";
import "../../../Root.css";

import { useState } from "react";

function Footer() {
  const [tooltip, setToolTip] = useState("");
  return (
    <footer className="footer">
      <div className="footer-columns">
        <div className="brand">
          <h2>TechZone</h2>
          <article>Your trusted destination for modern technology.</article>
        </div>
        <div className="quick-links">
          <h2>Quick Links</h2>
          <ul>
            <li>Home</li>
            <li>Shop</li>
            <li>About Us</li>
            <li>Contact Us</li>
          </ul>
        </div>
        <div className="customer-support">
          <h2>Customer Support</h2>
          <ul>
            <li>FAQ</li>
            <li>Shipping & Delivery</li>
            <li>Returns & Refunds</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div className="contact-us">
          <h2>Contact Us</h2>
          <ul>
            <li>
              <FaEnvelope /> Support@techzone.com
            </li>
            <li>
              <FaPhone /> +98 905 158 4385
            </li>
            <li>
              <FaLocationDot /> Fars - Abadeh - Soghad
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-middle">
        <div className="social-icons">
          <ul>
            <li>
              <p
                className={`tooltip ${tooltip === "instagram" ? "active" : ""}`}
              >
                Instagram
              </p>
              <FaInstagram
                onMouseEnter={() => setToolTip("instagram")}
                onMouseLeave={() => setToolTip("")}
              />
            </li>
            <li>
              <p className={`tooltip ${tooltip === "github" ? "active" : ""}`}>
                Github
              </p>

              <FaGithub
                onMouseEnter={() => setToolTip("github")}
                onMouseLeave={() => setToolTip("")}
              />
            </li>
            <li>
              <p
                className={`tooltip ${tooltip === "linkedin" ? "active" : ""}`}
              >
                Linkedin
              </p>

              <FaLinkedinIn
                onMouseEnter={() => setToolTip("linkedin")}
                onMouseLeave={() => setToolTip("")}
              />
            </li>
            <li>
              <p className={`tooltip ${tooltip === "x" ? "active" : ""}`}>
                Twitter
              </p>

              <FaXTwitter
                onMouseEnter={() => setToolTip("x")}
                onMouseLeave={() => setToolTip("")}
              />
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="copyright">
          <article>© 2026 TechZone. All rights reserved.</article>
        </div>
        <div className="legal-links">
          <p> Privacy Policy | Terms & Conditions</p>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
