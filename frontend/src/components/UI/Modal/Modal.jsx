import React from "react";
import "./Modal.css";
import { motion } from "framer-motion";

const Modal = ({ setModal }) => {
  return (
    <motion.div 
      className="modal__wrapper"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div 
        className="single__modal"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
      >
        <span className="close__modal">
          <i className="ri-close-line" onClick={()=>setModal(false)}></i>
        </span>
        <h6 className="text-center text-light">Place a Bid</h6>
        <p className="text-center text-light">
          You must bid at least <span className="money">5.89ETH</span>
        </p>

        <div className="input__item mb-4">
          <input type="number" placeholder="00 : 00 ETH " />
        </div>
        <div className="input__item mb-3">
          <h6>Enter Quality,7 available</h6>
          <input type="number" placeholder="Enter Quality " />
        </div>

        <div className="d-flex align-items-center justify-content-between">
          <p>You must bid at least</p>
          <span className="money">5.89 ETH</span>
        </div>
        <div className="d-flex align-items-center justify-content-between">
          <p>Service Fee</p>
          <span className="money">0.89 ETH</span>
        </div>
        <div className="d-flex align-items-center justify-content-between">
          <p>Total Bid Amount</p>
          <span className="money">5.89 ETH</span>
        </div>

        <motion.button 
          className="place__bid-btn"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        >
          Place a Bid
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default Modal;
