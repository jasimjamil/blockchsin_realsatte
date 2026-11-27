import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { assets } from "../../assets/data/assetsData";
import "./asset.css";

const AssetCard = ({ asset }) => {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/asset/${asset.id}`);
  };

  return (
    <motion.div 
      className="single__asset__card"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="asset__img">
        <motion.img src={asset.image} alt={asset.name} whileHover={{ scale: 1.05 }} />
      </div>
      <div className="asset__content">
        <h5 className="asset__title">
          <Link to={`/asset/${asset.id}`}>{asset.name}</Link>
        </h5>
        <div className="asset__info-wrapper">
          <div className="asset__info">
            <h6>Location</h6>
            <p>{asset.location}</p>
          </div>
          <div className="asset__info">
            <h6>Price</h6>
            <p>${asset.price.toLocaleString()}</p>
          </div>
        </div>
        <div className="asset__footer">
          <motion.button
            className="details__btn"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            onClick={handleViewDetails}
          >
            View Details
          </motion.button>
          <span className={`verification ${asset.verified ? 'verified' : 'unverified'}`}>
            {asset.verified ? 'Verified' : 'Unverified'}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

const Assets = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredAssets, setFilteredAssets] = useState(assets);

  const handleSearch = (event) => {
    const term = event.target.value.toLowerCase();
    setSearchTerm(term);
    const filtered = assets.filter(
      (asset) =>
        asset.name.toLowerCase().includes(term) ||
        asset.location.toLowerCase().includes(term) ||
        asset.owner.toLowerCase().includes(term)
    );
    setFilteredAssets(filtered);
  };

  return (
    <div className="assets__container">
      <div className="search__container">
        <div className="search__wrapper">
          <input
            type="text"
            placeholder="Search assets..."
            value={searchTerm}
            onChange={handleSearch}
            className="search__input"
          />
          <button className="sort__btn">Sort</button>
        </div>
      </div>
      <div className="assets__grid">
        {filteredAssets.map((asset) => (
          <AssetCard key={asset.id} asset={asset} />
        ))}
      </div>
    </div>
  );
};

export default Assets;

