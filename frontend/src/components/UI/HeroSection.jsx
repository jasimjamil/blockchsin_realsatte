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
                Explore Unique Digital Real Estate
                <span>Buy and Sell Extraordinary</span> Property NFTs
              </motion.h2>
              <motion.p
                variants={textAnimation}
                initial="hidden"
                animate="visible"
              >
                Discover a new era of property investment with NFTs that transform real estate into globally accessible digital assets. Experience seamless, secure transactions and unlock a world of innovative investment opportunities.              </motion.p>
              <motion.div
                className="hero__btns d-flex align-items-center gap-4"
                variants={buttonAnimation}
                initial="hidden"
                animate="visible"
              >
                <button className="explore__btns d-flex align-items-center gap-2">
                  <i className="ri-rocket-line"></i>
                  <Link to="/market">Explore</Link>
                </button>
                <button className="create__btns d-flex align-items-center gap-2">
                  <i className="ri-ball-pen-line"></i>
                  <Link to="/create">Create</Link>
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
