import React, { useRef, useEffect } from "react";
import { Container } from "reactstrap";
import { NavLink, Link } from "react-router-dom";
import { useWallet } from "../../context/WalletContext";
import { CHAIN, CONTRACT_ADDRESS, explorerAddress } from "../../blockchain/config";
import RoleSwitcher from "../Milkiyat/RoleSwitcher";
import "./header.css";

const NAV__LINKS = [
  { display: "Home", url: "/home" },
  { display: "Market", url: "/market" },
  { display: "Verify", url: "/verify" },
  { display: "Register", url: "/addasset" },
  { display: "My Properties", url: "/assets" },
];

const Header = () => {
  const headerRef = useRef(null);
  const menuRef = useRef(null);
  const wallet = useWallet();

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

  // In Demo Mode the Registrar tab is always shown (clicking it switches to the demo Registrar role).
  const showRegistrar = wallet.isRegistrar || wallet.demoAvailable;
  const links = showRegistrar ? [...NAV__LINKS, { display: "Registrar", url: "/registrar" }] : NAV__LINKS;

  const onNavClick = (item) => {
    if (item.url === "/registrar" && wallet.demoAvailable && wallet.isDemo && wallet.demoRole !== "registrar") {
      wallet.selectMode("registrar");
    }
    toggleMenu();
  };

  return (
    <header className="header" ref={headerRef}>
      <Container>
        <div className="navigation">
          <Link to="/home" className="logo" style={{ textDecoration: "none" }}>
            <svg className="mk-logo-mark" viewBox="0 0 64 64" aria-hidden="true">
              <defs>
                <linearGradient id="mkg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#e84142" />
                  <stop offset="1" stopColor="#ff6b4a" />
                </linearGradient>
              </defs>
              <path d="M32 4 8 13v17c0 15 10.3 26.4 24 30 13.7-3.6 24-15 24-30V13L32 4z" fill="url(#mkg)" />
              <path d="M20 32l8 8 16-17" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className="brand-name">Milkiyat</div>
          </Link>
          <div className="nav__menu" ref={menuRef}>
            <ul className="nav__list">
              {links.map((item) => (
                <li className="nav__item" key={item.url}>
                  <NavLink
                    to={item.url}
                    className={({ isActive }) => (isActive ? "active nav__link" : "nav__link")}
                    onClick={() => onNavClick(item)}
                  >
                    {item.display}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
          <div className="nav__right d-flex align-items-center gap-2">
            <a
              className={`network-pill ${CHAIN.chainId === 31337 ? "network-pill--local" : ""}`}
              href={explorerAddress(CONTRACT_ADDRESS) || undefined}
              target="_blank"
              rel="noreferrer"
              title={`Connected to ${CHAIN.name}. Click to see the smart contract.`}
            >
              <span className="network-dot" />
              <span className="network-label">{CHAIN.chainId === 31337 ? "Local chain" : "Fuji"}</span>
            </a>
            <RoleSwitcher />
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
