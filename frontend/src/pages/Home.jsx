import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HeroSection from '../components/UI/HeroSection';
import StepSection from '../components/UI/Step-section/StepSection';
import Loader from '../components/Loader/Loader';
import { ActivityFeed, LiveStats, ProblemSection, ProofSection, RecentProperties } from '../components/Milkiyat/HomeSections';

const Home = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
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
          <LiveStats />
          <ProblemSection />
          <StepSection />
          <RecentProperties />
          <ActivityFeed />
          <ProofSection />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Home;
