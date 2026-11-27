import React from "react";
import { Container } from "reactstrap";
import { Link } from "react-router-dom";
import { CHAIN, CONTRACT_ADDRESS, explorerAddress } from "../../blockchain/config";
import { shortAddress } from "../../blockchain/contract";
import "./footer.css";

const LINKS = [
  { display: "Verify a Plot", url: "/verify" },
  { display: "Register Property", url: "/addasset" },
  { display: "Marketplace", url: "/market" },
  { display: "My Properties", url: "/assets" },
];

const Footer = () => (
  <footer className="footer">
    <Container>
      <div className="mk-footer">
        <div>
          <h2 className="d-flex gap-2 align-items-center" style={{ color: "#fff", marginBottom: 6 }}>
            <span className="logo-icon">
              <i className="ri-shield-check-fill"></i>
            </span>
            Milkiyat
          </h2>
          <p className="description" style={{ margin: 0 }}>
            Tamper-proof property registry for Pakistan, on Avalanche.
          </p>
        </div>
        <ul className="mk-footer-links">
          {LINKS.map((item) => (
            <li key={item.url}>
              <Link to={item.url}>{item.display}</Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="mk-footer-bottom">
        <span>Built on Avalanche · Team1 × GDGoC GIKI BASECAMP 2026</span>
        {CONTRACT_ADDRESS && (
          <span>
            Smart contract on {CHAIN.name}:{" "}
            {explorerAddress(CONTRACT_ADDRESS) ? (
              <a href={explorerAddress(CONTRACT_ADDRESS)} target="_blank" rel="noreferrer" className="mk-mono">
                {shortAddress(CONTRACT_ADDRESS)}
              </a>
            ) : (
              <span className="mk-mono">{shortAddress(CONTRACT_ADDRESS)}</span>
            )}
          </span>
        )}
      </div>
    </Container>
  </footer>
);

export default Footer;
