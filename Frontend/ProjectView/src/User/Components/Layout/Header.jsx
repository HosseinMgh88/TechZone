import "../../../Root.css";
import "../Styles/Header.css";
import AuthContext from "../../../Context/AuthContext";
import UserMenu from "./UserMenu";
import { CartContext } from "../../../Context/CartContext";
import { WishlistContext } from "../../../Context/WishlistContext";

import {
  FiZap,
  FiHeart,
  FiShoppingCart,
  FiUser,
  FiMenu,
  FiX,
  FiHome,
  FiBox,
  FiInfo,
  FiMail,
} from "react-icons/fi";

import { NavLink } from "react-router-dom";
import { useContext, useState } from "react";

function Header({ openModal }) {
  const { user } = useContext(AuthContext);
  const { cart } = useContext(CartContext);
  const { wishlist } = useContext(WishlistContext);

  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const cartCounter = cart?.reduce(
    (total, product) => total + product.quantity,
    0,
  );

  const wishlistCounter = wishlist?.length;

  const logo = "TechZone";

  const navLinks = [
    {
      name: "Home",
      link: "/",
      icon: <FiHome />,
    },
    {
      name: "Products",
      link: "/products",
      icon: <FiBox />,
    },
    {
      name: "About",
      link: "/about",
      icon: <FiInfo />,
    },
    {
      name: "Contact",
      link: "/contact",
      icon: <FiMail />,
    },
  ];

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="logo">
        <span>
          <FiZap className="logo-icon" />
        </span>

        <span>{logo}</span>
      </div>

      <nav className={`navbar ${isMobileMenuOpen ? "mobile-open" : ""}`}>
        <ul className="link-list">
          {navLinks.map((navLink, index) => (
            <li key={index} className="link">
              <NavLink to={navLink.link} onClick={closeMobileMenu}>
                {navLink.name}
                {navLink.icon}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="navigation-icons">
        <div className="nav-icon">
          {cartCounter > 0 && (
            <span className="counter">{cartCounter}</span>
          )}

          <NavLink to="/cart">
            <FiShoppingCart />
          </NavLink>
        </div>

        <div className="nav-icon">
          {wishlistCounter > 0 && (
            <span className="counter">{wishlistCounter}</span>
          )}

          <NavLink to="/wishlist">
            <FiHeart />
          </NavLink>
        </div>

        <div className="nav-icon">
          <span
            onClick={() => {
              user
                ? setIsUserMenuOpen(!isUserMenuOpen)
                : openModal();
            }}
          >
            <FiUser />
          </span>

          {isUserMenuOpen && <UserMenu />}
        </div>

        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  );
}

export default Header;