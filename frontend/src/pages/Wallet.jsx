import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Loader from '../components/Loader/Loader.jsx';
import './styles/wallet.css';

const Wallet = () => {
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
      transition: { duration: 0.5, ease: "easeInOut" },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeInOut", delay: 0.5 },
    },
  };

  return (
    <div className="wallet-container">
      {isLoading ? (
        <Loader />
      ) : (
        <motion.div
          className="wallet-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h2
            className="wallet-title"
            variants={textVariants}
          >
            No Wallet Exists Right Now
          </motion.h2>
          <motion.p
            className="wallet-description"
            variants={textVariants}
          >
            Please connect your wallet to see your assets.
          </motion.p>
          <motion.button
            className="wallet-button"
            whileHover={{ scale: 1.05, boxShadow: "0 5px 15px rgba(0, 0, 0, 0.3)" }}
            whileTap={{ scale: 0.95 }}
          >
            Connect Wallet
          </motion.button>
        </motion.div>
      )}
    </div>
  );
};

export default Wallet;
