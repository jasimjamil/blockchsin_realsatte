import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./nft-card.css";
import Modal from "../Modal/Modal.jsx";

const Nftcard = (props) => {
  const { title, id, currentBid, imgUrl, creatorImg, creator } = props.item;
  const [showModal, setModal] = useState(false);

  return (
    <>
      <motion.div 
        className="single__nft__card"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="nft__img">
          <motion.img src={imgUrl} alt="" whileHover={{ scale: 1.05 }} />
        </div>
        <div className="nft__content">
          <h5 className="nft__title">
            <Link to={`/market/${id}`}>{title}</Link>
          </h5>
          <div className="creator__info-wrapper d-flex gap-3">
            <div className="creator__img">
              <img src={creatorImg} alt="" className="w-100" />
            </div>
            <div className="creator__info d-flex w-100 align-items-center justify-content-between">
              <div>
                <h6>Created By</h6>
                <p>{creator}</p>
              </div>
              <div className="w-50">
                <h6>Current Bid</h6>
                <p>{currentBid} ETH</p>
              </div>
            </div>
          </div>
          <div className="mt-3 d-flex align-items-center justify-content-between">
            <motion.button
              className="bid__btn d-flex align-items-center gap-1"
              onClick={() => setModal(true)}
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
            >
              <i className="ri-shopping-bag-line"></i>Place Bid
            </motion.button>

            {showModal && <Modal setModal={setModal} />}

            <span className="history__link">
              <Link to="#">View History</Link>
            </span>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default Nftcard;
