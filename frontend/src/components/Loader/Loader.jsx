import React from 'react';
import { motion } from 'framer-motion';
import { css, keyframes } from 'goober';
import './Loader.css';

const leftSwing = keyframes`
  50%,
  100% {
    transform: translateX(0);
  }
`;

const rightSwing = keyframes`
  50% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(100%);
  }
`;

const BouncingBalls = ({ color = '#e84142', width = '100px', height = '30px', duration = '0.5s' }) => {
  return (
    <div
      className={css`
        display: inline-flex;
        flex-flow: row nowrap;
        align-items: center;
        justify-content: space-between;
        width: ${width};

        & div {
          width: calc(${width} / 3);
          height: ${height};
          border-radius: 50%;
          background-color: ${color};
        }

        & div:nth-of-type(1) {
          transform: translateX(-100%);
          animation: ${leftSwing} ${duration} ease-in alternate infinite;
        }

        & div:nth-of-type(3) {
          transform: translateX(0);
          animation: ${rightSwing} ${duration} ease-out alternate infinite;
        }
      `}
    >
      <div></div>
      <div></div>
      <div></div>
    </div>
  );
};

const loaderVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const Loader = () => {
  return (
    <motion.div
      className="loader"
      variants={loaderVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
    >
      <div className="loader-content">
        <motion.div
          className="loader-animation"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          <BouncingBalls />
        </motion.div>
        <motion.div
          className="loader-text"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          Loading...
        </motion.div>
      </div>
      <div className="loader-overlay"></div>
    </motion.div>
  );
};

export default Loader;
