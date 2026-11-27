// ShowDetails.jsx
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { FaHome, FaBed, FaBath, FaRulerCombined, FaCalendarAlt } from 'react-icons/fa';
import { assets } from '../../assets/data/assetsData';
import './showDetails.css';
import ShowOffers from './ShowOffers';

const ShowDetails = () => {
  const { id } = useParams();
  const asset = assets.find(a => a.id === parseInt(id));
  const [activeTab, setActiveTab] = useState('details');
  const [showOffers, setShowOffers] = useState(false);


  if (!asset) {
    return <div className="not-found">Asset not found</div>;
  }

  return (
    <motion.div
      className="show-details"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.h1
        className="asset-title"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        {asset.name}
      </motion.h1>

      <div className="asset-content">
        <motion.div
          className="asset-image-container"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <img src={asset.image} alt={asset.name} className="asset-image" />
          <div className="image-overlay">
            <button className="view-gallery-btn">View Gallery</button>
          </div>
        </motion.div>

        <motion.div
          className="asset-info"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="price-tag">${asset.price.toLocaleString()}</div>
          <div className="info-grid">
            <div className="info-item">
              <FaHome className="info-icon" />
              <span>{asset.location}</span>
            </div>
            <div className="info-item">
              <FaBed className="info-icon" />
              <span>{asset.bedrooms} Bedrooms</span>
            </div>
            <div className="info-item">
              <FaBath className="info-icon" />
              <span>{asset.bathrooms} Bathrooms</span>
            </div>
            <div className="info-item">
              <FaRulerCombined className="info-icon" />
              <span>{asset.area} sq ft</span>
            </div>
            <div className="info-item">
              <FaCalendarAlt className="info-icon" />
              <span>Built in {asset.yearBuilt}</span>
            </div>
          </div>
          <div className="amenities">
            <h3>Amenities</h3>
            <ul>
              {asset.amenities.map((amenity, index) => (
                <li key={index}>{amenity}</li>
              ))}
            </ul>
          </div>
          <button className="cta-button" onClick={() => setShowOffers(true)}>See All Offers</button>
        </motion.div>
      </div>

      <div className="asset-tabs">
        <button
          className={`tab-button ${activeTab === 'details' ? 'active' : ''}`}
          onClick={() => setActiveTab('details')}
        >
          Details
        </button>
        <button
          className={`tab-button ${activeTab === 'location' ? 'active' : ''}`}
          onClick={() => setActiveTab('location')}
        >
          Location
        </button>
        <button
          className={`tab-button ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          History
        </button>
        <button
          className={`tab-button ${activeTab === 'nft' ? 'active' : ''}`}
          onClick={() => setActiveTab('nft')}
        >
          NFT Details
        </button>
      </div>

      <motion.div
        className="tab-content"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        key={activeTab}
      >
        {activeTab === 'details' && (
          <div className="details-tab">
            <h2>Property Details</h2>
            <p>{asset.description}</p>
            <div className="property-features">
              <h3>Features</h3>
              <ul className="features-list">
                <li>Central Air Conditioning</li>
                <li>Hardwood Floors</li>
                <li>Fireplace</li>
                <li>Attached Garage</li>
                {/* Add more features as needed */}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'location' && (
          <div className="location-tab">
            <h2>Location</h2>
            <MapContainer center={[asset.coordinates.lat, asset.coordinates.lng]} zoom={13} style={{ height: '400px', width: '100%' }}>
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Marker position={[asset.coordinates.lat, asset.coordinates.lng]}>
                <Popup>{asset.name}</Popup>
              </Marker>
            </MapContainer>
            <div className="nearby-places">
              <h3>Nearby Places</h3>
              <ul className="places-list">
                <li>Schools: 2 miles</li>
                <li>Shopping Center: 1.5 miles</li>
                <li>Park: 0.5 miles</li>
                {/* Add more nearby places */}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="history-tab">
            <h2>Property History</h2>
            <ul className="history-list">
              {asset.history.map((event, index) => (
                <motion.li
                  key={index}
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <span className="event-date">{event.date}</span>
                  <span className="event-description">{event.event}</span>
                  {event.price && <span className="event-price">${event.price.toLocaleString()}</span>}
                </motion.li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'nft' && (
          <div className="nft-tab">
            <h2>NFT Details</h2>
            <div className="nft-info">
              <p><strong>Token ID:</strong> {asset.tokenId}</p>
              <p><strong>Blockchain:</strong> Ethereum</p>
              <p><strong>Smart Contract Address:</strong> 0x1234...5678</p>
              <p><strong>Minted Date:</strong> {asset.mintedDate}</p>
            </div>
            <div className="nft-benefits">
              <h3>Benefits of NFT Ownership</h3>
              <ul className="benefits-list">
                <li>Proof of Ownership</li>
                <li>Easy Transfer of Property Rights</li>
                <li>Fractional Ownership Possibilities</li>
                <li>Transparent Transaction History</li>
              </ul>
            </div>
            <button className="view-nft-button">View on OpenSea</button>
          </div>
        )}
        <ShowOffers
          isOpen={showOffers}
          onClose={() => setShowOffers(false)}
          offers={asset.offers} 
        />

      </motion.div>
    </motion.div>
  );
};

export default ShowDetails;
