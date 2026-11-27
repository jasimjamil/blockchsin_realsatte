import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Axios from "axios";
import { motion } from "framer-motion";
import Loader from '../Loader/Loader';
import "./signup.css";

function SignUp() {
  const [userFnamereg, setUserFnamereg] = useState("");
  const [userLnamereg, setUserLnamereg] = useState("");
  const [userEmail, setuserEmail] = useState("");
  const [userpass, setUserpass] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulating loading delay
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  }, []);

  const register = (e) => {
    e.preventDefault();
    console.log(userFnamereg);
    console.log(userpass);
    Axios.post("http://localhost:5000/user/register", {
      First_Name: userFnamereg,
      Second_Name: userLnamereg,
      Email: userEmail,
      password: userpass,
    }).then((response) => {
      console.log(response);
    });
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
    <div className="signup-container">
      {isLoading ? (
        <Loader />
      ) : (
        <motion.form
          className="signup-form"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h3
            className="signup-title"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Sign Up
          </motion.h3>
          <div className="mb-3">
            <label className="form-label">First name</label>
            <motion.input
              type="text"
              className="form-control"
              placeholder="First name"
              onChange={(e) => {
                setUserFnamereg(e.target.value);
              }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Last name</label>
            <motion.input
              type="text"
              className="form-control"
              placeholder="Last name"
              onChange={(e) => {
                setUserLnamereg(e.target.value);
              }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Email address</label>
            <motion.input
              type="email"
              className="form-control"
              placeholder="Enter email"
              onChange={(e) => {
                setuserEmail(e.target.value);
              }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <motion.input
              type="password"
              className="form-control"
              placeholder="Enter password"
              onChange={(e) => {
                setUserpass(e.target.value);
              }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 1 }}
            />
          </div>
          <motion.button
            type="submit"
            className="btn btn-primary signup-btn"
            onClick={register}
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            Sign Up
          </motion.button>
          <motion.p
            className="login-link"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.2 }}
          >
            Already registered? <Link to="/Login">Sign In</Link>
          </motion.p>
        </motion.form>
      )}
    </div>
  );
}

export default SignUp;
