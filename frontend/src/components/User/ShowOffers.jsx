// ShowOffers.jsx
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaEthereum, FaUser, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import './ShowOffers.css';

// Enhanced example offers data
const exampleOffers = [
  {
    amount: 1.5,
    from: '0x1234...5678',
    name: 'Alice Johnson',
    location: 'New York, USA',
    timestamp: '2023-05-15T14:30:00Z',
    reputation: 4.8
  },
  {
    amount: 1.7,
    from: '0xabcd...efgh',
    name: 'Bob Smith',
    location: 'London, UK',
    timestamp: '2023-05-15T15:45:00Z',
    reputation: 4.5
  },
  {
    amount: 1.6,
    from: '0x9876...5432',
    name: 'Charlie Brown',
    location: 'Sydney, Australia',
    timestamp: '2023-05-15T16:15:00Z',
    reputation: 4.9
  },
];

const ShowOffers = ({ isOpen, onClose, offers = exampleOffers }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="show-offers-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="show-offers-content"
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 500 }}
          >
            <motion.button
              className="close-button"
              onClick={onClose}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaTimes />
            </motion.button>
            <motion.h2
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              All Offers
            </motion.h2>
            {offers.length > 0 ? (
              <div className="offers-list">
                {offers.map((offer, index) => (
                  <motion.div
                    key={index}
                    className="offer-item"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="offer-details">
                      <span className="offer-amount">
                        <FaEthereum /> {offer.amount} ETH
                      </span>
                      <span className="offer-from">from {offer.from}</span>
                      <div className="user-info">
                        <span><FaUser /> {offer.name}</span>
                        <span><FaMapMarkerAlt /> {offer.location}</span>
                        <span><FaClock /> {new Date(offer.timestamp).toLocaleString()}</span>
                      </div>
                      <div className="user-reputation">
                        Reputation: {offer.reputation} / 5
                        <div className="reputation-bar" style={{ width: `${offer.reputation * 20}%` }}></div>
                      </div>
                    </div>
                    <div className="offer-actions">
                      <motion.button
                        className="accept-button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Accept
                      </motion.button>
                      <motion.button
                        className="decline-button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Decline
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <motion.p
                className="no-offers"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                No offers available at the moment.
              </motion.p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ShowOffers;
