import React, { useRef, useEffect } from "react";
import { Container } from "reactstrap";
import { NavLink, Link } from "react-router-dom";
import logoImage from '../../assets/images/logo-removebg-preview.png';
import "./header.css";

const NAV__LINKS = [
  { display: "Home", url: "/home" },
  { display: "Market", url: "/market" },
  { display: "Contact", url: "/contact" },
  { display: "Create", url: "/create" },
  { display: "Predict", url: "/prediction" },
  { display: "Profile", url: "/profile" },
];

const Header = ({ toggleSidebar }) => {
  const headerRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (document.body.scrollTop > 80 || document.documentElement.scrollTop > 80) {
        headerRef.current.classList.add("header__shrink");
      } else {
        headerRef.current.classList.remove("header__shrink");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => menuRef.current.classList.toggle("active__menu");

  const handleNavClick = (item) => {
    if (item.display === "Profile") {
      toggleSidebar();
    }
    toggleMenu();
  };

  return (
    <header className="header" ref={headerRef}>
      <Container>
        <div className="navigation">
          <div className="logo">
            <img src={logoImage} alt="Logo" />
            <div className="brand-name">BlockVest</div>
          </div>
          <div className="nav__menu" ref={menuRef}>
            <ul className="nav__list">
              {NAV__LINKS.map((item, index) => (
                <li className="nav__item" key={index}>
                  <NavLink 
                    to={item.url} 
                    className={({ isActive }) => isActive ? "active nav__link" : "nav__link"}
                    onClick={() => handleNavClick(item)}
                  >
                    {item.display}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
          <div className="nav__right d-flex align-items-center">
            <button className="btn d-flex align-items-center">
              <i className="ri-wallet-line"></i>
              <Link to="/wallet">Connect Wallet</Link>
            </button>
            <span className="mobile__menu" onClick={toggleMenu}>
              <i className="ri-menu-line"></i>
            </span>
          </div>
        </div>
      </Container>
    </header>
  );
};

export default Header;
