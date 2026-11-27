import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaClock, FaCheckCircle, FaExclamationTriangle, FaSpinner, FaTimes } from "react-icons/fa";
import { assets } from "../../assets/data/assetsData";
import "./pendingAssets.css";

const AssetDetailsModal = ({ asset, onClose }) => {
    return (
        <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <motion.div
                className="modal-content"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 500 }}
            >
                <button className="close-button" onClick={onClose}>
                    <FaTimes />
                </button>
                <h2>{asset.name}</h2>
                <img src={asset.image} alt={asset.name} className="modal-image" />
                <div className="asset-details">
                    <p><strong>Location:</strong> {asset.location}</p>
                    <p><strong>Price:</strong> ${asset.price.toLocaleString()}</p>
                    <p><strong>Owner:</strong> {asset.owner}</p>
                    <p><strong>Bedrooms:</strong> {asset.bedrooms}</p>
                    <p><strong>Bathrooms:</strong> {asset.bathrooms}</p>
                    <p><strong>Area:</strong> {asset.area} sq ft</p>
                    <p><strong>Year Built:</strong> {asset.yearBuilt}</p>
                    <p><strong>Amenities:</strong> {asset.amenities.join(", ")}</p>
                    <p><strong>Description:</strong> {asset.description}</p>
                </div>
                <div className="asset-history">
                    <h3>Asset History</h3>
                    {asset.history.map((event, index) => (
                        <div key={index} className="history-event">
                            <p><strong>{event.date}:</strong> {event.event}</p>
                            {event.price && <p>Price: ${event.price.toLocaleString()}</p>}
                        </div>
                    ))}
                </div>
            </motion.div>
        </motion.div>
    );
};

const PendingAssetCard = ({ asset, onViewDetails }) => {
    const getStatusIcon = (status) => {
        switch (status) {
            case "Under Review":
                return <FaClock className="status-icon review" />;
            case "Minting":
                return <FaSpinner className="status-icon minting" />;
            case "Awaiting Approval":
                return <FaExclamationTriangle className="status-icon approval" />;
            case "Metadata Completion":
                return <FaCheckCircle className="status-icon metadata" />;
            default:
                return null;
        }
    };

    const status = ["Under Review", "Minting", "Awaiting Approval", "Metadata Completion"][Math.floor(Math.random() * 4)];
    const progress = Math.floor(Math.random() * 100);

    return (
        <motion.div
            className="single__pending__asset__card"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.03 }}
        >
            <div className="asset__img">
                <motion.img
                    src={asset.image}
                    alt={asset.name}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                />
            </div>
            <div className="asset__content">
                <h5 className="asset__title">{asset.name}</h5>
                <div className="asset__info">
                    <p><strong>Location:</strong> {asset.location}</p>
                    <p><strong>Price:</strong> ${asset.price.toLocaleString()}</p>
                </div>
                <div className="asset__status">
                    {getStatusIcon(status)}
                    <span>{status}</span>
                </div>
                <div className="progress__bar">
                    <motion.div
                        className="progress__fill"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                    />
                </div>
                <div className="asset__footer">
                    <motion.button
                        className="details__btn"
                        whileHover={{ scale: 1.05, backgroundColor: "#3a7bc8" }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        onClick={() => onViewDetails(asset)}
                    >
                        View Details
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
};

const PendingAssets = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [filteredAssets, setFilteredAssets] = useState(assets);
    const [selectedAsset, setSelectedAsset] = useState(null);

    useEffect(() => {
        setFilteredAssets(assets);
    }, []);

    const handleSearch = (event) => {
        const term = event.target.value.toLowerCase();
        setSearchTerm(term);
        const filtered = assets.filter(
            (asset) =>
                asset.name.toLowerCase().includes(term) ||
                asset.location.toLowerCase().includes(term)
        );
        setFilteredAssets(filtered);
    };

    const handleViewDetails = (asset) => {
        setSelectedAsset(asset);
    };

    const handleCloseModal = () => {
        setSelectedAsset(null);
    };

    return (
        <div className="pending__assets__container">
            <motion.h2
                className="section__title"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                Pending Assets
            </motion.h2>
            <div className="search__container">
                <div className="search__wrapper">
                    <motion.input
                        type="text"
                        placeholder="Search pending assets..."
                        value={searchTerm}
                        onChange={handleSearch}
                        className="search__input"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    />
                    <motion.button
                        className="filter__btn"
                        whileHover={{ scale: 1.05, backgroundColor: "#3a7bc8" }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        Filter
                    </motion.button>
                </div>
            </div>
            <AnimatePresence>
                <motion.div
                    className="pending__assets__grid"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                >
                    {filteredAssets.map((asset) => (
                        <PendingAssetCard key={asset.id} asset={asset} onViewDetails={handleViewDetails} />
                    ))}
                </motion.div>
            </AnimatePresence>
            <AnimatePresence>
                {selectedAsset && (
                    <AssetDetailsModal asset={selectedAsset} onClose={handleCloseModal} />
                )}
            </AnimatePresence>
        </div>
    );
};

export default PendingAssets;
