import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HeroSection from '../components/UI/HeroSection';
import Liveauction from '../components/UI/live action/Liveauction';
import SellerSection from '../components/UI/Seller-section/SellerSection';
import Trending from '../components/UI/Trending-section/Trending';
import StepSection from '../components/UI/Step-section/StepSection';
import Loader from '../components/Loader/Loader';

const Home = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, []);

  return (
    <AnimatePresence>
      {loading ? (
        <Loader key="loader" />
      ) : (
        <motion.div
          key="content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <HeroSection />
          <Liveauction />
          <SellerSection />
          <Trending />
          <StepSection />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Home;
