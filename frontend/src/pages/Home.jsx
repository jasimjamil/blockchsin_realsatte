import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Loader from '../components/Loader/Loader';
import { ActivityFeed, FinalCta, HowItWorks, LiveStats, ProblemSection, ProofSection, RecentProperties } from '../components/Milkiyat/HomeSections';
import Hero from '../components/Milkiyat/Hero';

const Home = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 300);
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
          <Hero />
          <LiveStats />
          <ProblemSection />
          <HowItWorks />
          <RecentProperties />
          <ActivityFeed />
          <ProofSection />
          <FinalCta />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Home;
