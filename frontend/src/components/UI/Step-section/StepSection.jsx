import React from "react";
import "./StepSection.css";
import { Link } from "react-router-dom";
import { Container, Row, Col } from "reactstrap";

const STEP__DATA = [
  {
    title: "1. Apply",
    desc: "The owner connects Core Wallet and submits plot details with the registry document.",
    icon: "ri-file-upload-line",
    url: "/addasset",
  },
  {
    title: "2. Registrar approves",
    desc: "The land authority verifies the papers and records the deed on Avalanche as an NFT.",
    icon: "ri-government-line",
    url: "/registrar",
  },
  {
    title: "3. Anyone verifies",
    desc: "Buyers check the real owner, full history and whether a document is original.",
    icon: "ri-shield-check-line",
    url: "/verify",
  },
  {
    title: "4. Sell with escrow",
    desc: "Payment and ownership move together in one transaction. No double selling.",
    icon: "ri-exchange-line",
    url: "/market",
  },
];

const StepSection = () => {
  return (
    <section className="step__section">
      <Container>
        <Row>
          <Col lg="12" className="mb-4">
            <h3 className="step__title">How Milkiyat works</h3>
          </Col>

          {STEP__DATA.map((item, index) => (
            <Col lg="3" md="4" sm="6" key={index} className="mb-4">
              <div className="single__step__item">
                <span>
                  <i className={item.icon}></i>
                </span>
                <div className="step__item__content">
                  <h5>
                    <Link to={item.url}>{item.title}</Link>
                  </h5>
                  <p className="mb-0">{item.desc}</p>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default StepSection;