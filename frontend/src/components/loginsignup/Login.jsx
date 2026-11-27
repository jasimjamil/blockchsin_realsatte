import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Loader from '../Loader/Loader';
import styled from 'styled-components';
import './login.css';

const LoginContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
  position: relative;
  overflow: hidden;
`;

const LoginForm = styled(motion.form)`
  background: rgba(255, 255, 255, 0.1);
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
  max-width: 400px;
  width: 100%;
  z-index: 1;
`;

const LoginTitle = styled(motion.h3)`
  text-align: center;
  margin-bottom: 30px;
  font-size: 2rem;
  font-weight: bold;
`;

const FormLabel = styled.label`
  font-size: 1rem;
  font-weight: 600;
`;

const FormControl = styled(motion.input)`
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: #fff;
  padding: 10px 15px;
  border-radius: 5px;
  font-size: 1rem;
  transition: box-shadow 0.3s;
  width: 100%;
  margin-bottom: 15px;

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(226, 80, 229, 0.4);
  }

  &::placeholder {
    color: rgba(255, 255, 255, 0.6);
  }
`;

const FormCheckInput = styled(motion.input)`
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.4);
  transition: background 0.3s, border-color 0.3s;
  margin-right: 10px;

  &:checked {
    background: #e250e5;
    border-color: #e250e5;
  }
`;

const LoginButton = styled(motion.button)`
  background: #e250e5;
  border: none;
  padding: 10px 20px;
  border-radius: 50px;
  font-size: 1rem;
  font-weight: 600;
  width: 100%;
  transition: background 0.3s;
  margin-top: 20px;

  &:hover {
    background: #c91dc9;
  }
`;

const SignupLink = styled(motion.p)`
  text-align: center;
  margin-top: 20px;
  font-size: 0.9rem;

  a {
    color: #e250e5;
    text-decoration: none;
    transition: color 0.3s;

    &:hover {
      color: #c91dc9;
    }
  }
`;

function Login() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulating loading delay
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: 'easeInOut' },
    },
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      boxShadow: '0 5px 15px rgba(0, 0, 0, 0.3)',
      transition: { duration: 0.3, ease: 'easeInOut' },
    },
    tap: {
      scale: 0.95,
      transition: { duration: 0.3, ease: 'easeInOut' },
    },
  };

  return (
    <LoginContainer>
      {isLoading ? (
        <Loader />
      ) : (
        <LoginForm
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <LoginTitle
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Sign In
          </LoginTitle>
          <div className="mb-3">
            <FormLabel>Email address</FormLabel>
            <FormControl
              type="email"
              placeholder="Enter email"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            />
          </div>
          <div className="mb-3">
            <FormLabel>Password</FormLabel>
            <FormControl
              type="password"
              placeholder="Enter password"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            />
          </div>
          <div className="mb-3 form-check">
            <FormCheckInput
              type="checkbox"
              id="customCheck1"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            />
            <FormLabel htmlFor="customCheck1">Remember me</FormLabel>
          </div>
          <LoginButton
            type="submit"
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            Submit
          </LoginButton>
          <SignupLink
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
          >
            Not have an account? <Link to="/signup">Sign Up</Link>
          </SignupLink>
        </LoginForm>
      )}
    </LoginContainer>
  );
}

export default Login;
