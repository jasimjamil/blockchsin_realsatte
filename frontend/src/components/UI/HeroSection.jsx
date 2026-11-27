import React from "react";
import { Container, Row, Col } from "reactstrap";
import { Link } from "react-router-dom";
import "./hero-section.css";
import heroImg from "../../assets/images/img-2-removebg-preview.png";
import { motion } from "framer-motion";

const HeroSection = () => {
  const textAnimation = {
    hidden: { y: -100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 1,
        ease: "easeInOut",
        delay: 0.5,
      },
    },
  };

  const imageAnimation = {
    hidden: { x: 100, opacity: 0, rotateY: 45 },
    visible: {
      x: 0,
      opacity: 1,
      rotateY: 0,
      transition: {
        duration: 1,
        ease: "easeInOut",
        delay: 1,
      },
    },
  };

  const buttonAnimation = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeInOut",
        delay: 1.5,
      },
    },
  };

  return (
    <section className="hero__section">
      <Container>
        <Row>
          <Col lg="6" md="6" sm="12" className="mb-4">
            <motion.div
              className="hero__content"
              variants={textAnimation}
              initial="hidden"
              animate="visible"
            >
              <motion.h2
                variants={textAnimation}
                initial="hidden"
                animate="visible"
              >
                Your Property, On-Chain
                <span>Tamper-Proof Ownership</span> for Pakistan
              </motion.h2>
              <motion.p
                variants={textAnimation}
                initial="hidden"
                animate="visible"
              >
                Fake registries, double-sold plots and file scams end here. Milkiyat records every title deed on the Avalanche blockchain: once registered, nobody can change, delete or forge it. Verify any plot in seconds and buy with built-in escrow.
              </motion.p>
              <motion.div
                className="hero__btns d-flex align-items-center gap-4"
                variants={buttonAnimation}
                initial="hidden"
                animate="visible"
              >
                <button className="explore__btns d-flex align-items-center gap-2">
                  <i className="ri-shield-check-line"></i>
                  <Link to="/verify">Verify a Plot</Link>
                </button>
                <button className="create__btns d-flex align-items-center gap-2">
                  <i className="ri-home-4-line"></i>
                  <Link to="/addasset">Register Property</Link>
                </button>
              </motion.div>
            </motion.div>
          </Col>

          <Col lg="6" md="6" sm="12">
            <motion.div
              className="hero__img"
              variants={imageAnimation}
              initial="hidden"
              animate="visible"
            >
              <img src={heroImg} className="w-100" alt="" />
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default HeroSection;
