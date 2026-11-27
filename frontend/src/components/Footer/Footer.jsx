import React from "react";
import { Container, Row, Col, ListGroup, ListGroupItem } from "reactstrap";
import { Link } from "react-router-dom";
import "./footer.css";

const MY__ACCOUNT = [
  {
    display: "Author Profile",
    url: "/seller-profile",
  },
  {
    display: "Create Item",
    url: "/create",
  },
  {
    display: "Collection",
    url: "/market",
  },
  {
    display: "Edit Profile",
    url: "/edit-profile",
  },
];

const RESOURCES = [
  {
    display: "Help Center",
    url: "#",
  },
  {
    display: "Partner",
    url: "#",
  },
  {
    display: "Community",
    url: "#",
  },
  {
    display: "Activity",
    url: "#",
  },
];

const COMPANY = [
  {
    display: "About",
    url: "#",
  },
  {
    display: "Career",
    url: "#",
  },
  {
    display: "Ranking",
    url: "#",
  },
  {
    display: "Contact Us",
    url: "/contact",
  },
];
const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row>
          <Col xs="12" className="mb-4">
            <div className="logo">
              <h2 className="d-flex gap-2 align-items-center justify-content-center">
                <span className="logo-icon">
                  <i className="ri-fire-fill"></i>
                </span>
                NFTs
              </h2>
            </div>
            <p className="description text-center">Tokenization</p>
          </Col>
          <Col xs="6" className="mb-4">
            <h5 className="footer-heading">My Accounts</h5>
            <ListGroup className="list__group">
              {MY__ACCOUNT.map((item, index) => (
                <ListGroupItem key={index} className="list__item">
                  <Link to={item.url}>{item.display}</Link>
                </ListGroupItem>
              ))}
            </ListGroup>
          </Col>
          <Col xs="6" className="mb-4">
            <h5 className="footer-heading">Resources</h5>
            <ListGroup className="list__group">
              {RESOURCES.map((item, index) => (
                <ListGroupItem key={index} className="list__item">
                  <Link to={item.url}>{item.display}</Link>
                </ListGroupItem>
              ))}
            </ListGroup>
          </Col>
          <Col xs="6" className="mb-4">
            <h5 className="footer-heading">Company</h5>
            <ListGroup className="list__group">
              {COMPANY.map((item, index) => (
                <ListGroupItem key={index} className="list__item">
                  <Link to={item.url}>{item.display}</Link>
                </ListGroupItem>
              ))}
            </ListGroup>
          </Col>
          <Col xs="12" className="mb-4">
            <h5 className="footer-heading text-center">Newsletter</h5>
            <div className="newsletter-container">
              <input type="text" className="newsletter" placeholder="Email" />
              <button className="subscribe-btn">Subscribe</button>
            </div>
            <div className="social__links">
              <span>
                <Link to="#">
                  <i className="ri-github-fill"></i>
                </Link>
              </span>
              <span>
                <Link to="#">
                  <i className="ri-instagram-fill"></i>
                </Link>
              </span>
              <span>
                <Link to="#">
                  <i className="ri-linkedin-box-fill"></i>
                </Link>
              </span>
            </div>
          </Col>
        </Row>
        <Row>
          <Col xs="12" className="mt-4 text-center">
            <p className="copyright">
              &copy; {new Date().getFullYear()} Developed by TB Company
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;