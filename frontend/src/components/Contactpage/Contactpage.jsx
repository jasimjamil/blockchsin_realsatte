import React, { useRef, useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import Loader from '../Loader/Loader';
import "./contactpage.css";

const Contactpage = () => {
  const form = useRef();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulating loading delay
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_krmmbp5",
        "template_17stpdi",
        form.current,
        "nqvABDIF3cvxfmdgp"
      )
      .then(
        (result) => {
          console.log(result.text);
          // Clear form fields after successful submission
          document.getElementById("name").value = "";
          document.getElementById("email").value = "";
          document.getElementById("message").value = "";
        },
        (error) => {
          console.log(error.text);
        }
      );
  };

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeInOut" },
    },
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      boxShadow: "0 5px 15px rgba(0, 0, 0, 0.3)",
      transition: { duration: 0.3, ease: "easeInOut" },
    },
    tap: {
      scale: 0.95,
      transition: { duration: 0.3, ease: "easeInOut" },
    },
  };

  return (
    <div className="contact-container">
      {isLoading ? (
        <Loader />
      ) : (
        <motion.div
          className="form__box"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h3
            className="contact-title"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            CONTACT ME
          </motion.h3>
          <form className="contact-form" ref={form} onSubmit={sendEmail}>
            <div className="mb-3">
              <label className="form-label">Name</label>
              <motion.input
                id="name"
                placeholder="Enter Your Name"
                className="form-control"
                type="text"
                name="user_name"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <motion.input
                id="email"
                placeholder="Enter your Email"
                className="form-control"
                type="email"
                name="user_email"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Message</label>
              <motion.textarea
                id="message"
                placeholder="Enter Your Message"
                className="form-control"
                name="message"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              />
            </div>
            <motion.button
              type="submit"
              className="btn__form2"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              Send
            </motion.button>
          </form>
        </motion.div>
      )}
    </div>
  );
};

export default Contactpage;
