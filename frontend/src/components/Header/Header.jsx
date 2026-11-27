import React, { useRef, useEffect } from "react";
import { Container } from "reactstrap";
import { NavLink, Link } from "react-router-dom";
import logoImage from '../../assets/images/logo-removebg-preview.png';
import { useWallet } from "../../context/WalletContext";
import { CHAIN, CONTRACT_ADDRESS, explorerAddress } from "../../blockchain/config";
import { shortAddress } from "../../blockchain/contract";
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

  const links = wallet.isRegistrar ? [...NAV__LINKS, { display: "Registrar", url: "/registrar" }] : NAV__LINKS;

  const walletLabel = !wallet.hasWallet
    ? "Install Core Wallet"
    : !wallet.account
    ? wallet.connecting
      ? "Connecting…"
      : "Connect Wallet"
    : !wallet.onRightChain
    ? "Switch to Fuji"
    : shortAddress(wallet.account);

  const onWalletClick = () => {
    if (wallet.account && !wallet.onRightChain) return wallet.switchNetwork();
    if (!wallet.account) return wallet.connect();
  };

  return (
    <header className="header" ref={headerRef}>
      <Container>
        <div className="navigation">
          <Link to="/home" className="logo" style={{ textDecoration: "none" }}>
            <img src={logoImage} alt="Milkiyat logo" />
            <div className="brand-name">Milkiyat</div>
          </Link>
          <div className="nav__menu" ref={menuRef}>
            <ul className="nav__list">
              {links.map((item) => (
                <li className="nav__item" key={item.url}>
                  <NavLink
                    to={item.url}
                    className={({ isActive }) => (isActive ? "active nav__link" : "nav__link")}
                    onClick={toggleMenu}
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
            <button
              className="btn d-flex align-items-center gap-2"
              onClick={onWalletClick}
              title={wallet.account ? `${wallet.account} on ${CHAIN.name}` : "Connect Core Wallet"}
            >
              <i className="ri-wallet-line"></i>
              <span style={{ color: "#fff" }}>{walletLabel}</span>
              {wallet.isRegistrar && wallet.onRightChain && (
                <span className="mk-badge mk-badge-approved wallet-role" style={{ marginLeft: 4 }}>Registrar</span>
              )}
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
