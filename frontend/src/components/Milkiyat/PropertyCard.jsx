import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { formatAvax } from "../../blockchain/contract";
import "./milkiyat.css";

const PropertyCard = ({ property }) => (
  <motion.div
    className="mk-card mk-property-card"
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
  >
    <Link to={`/asset/${property.tokenId}`} className="mk-property-img">
      <img src={property.image} alt={property.title} />
      <span className="mk-badge mk-badge-verified">
        <i className="ri-shield-check-line" /> On-chain
      </span>
    </Link>
    <div className="mk-property-body">
      <h5>
        <Link to={`/asset/${property.tokenId}`}>{property.title}</Link>
      </h5>
      <p className="mk-muted">
        <i className="ri-map-pin-line" /> {property.location}, {property.city}
      </p>
      <div className="mk-property-meta">
        <div>
          <span className="mk-label">Plot</span>
          <strong>{property.plotId}</strong>
        </div>
        <div>
          <span className="mk-label">Area</span>
          <strong>{property.areaSqft.toLocaleString()} sq ft</strong>
        </div>
        <div>
          <span className="mk-label">{property.forSale ? "Price" : "Status"}</span>
          <strong>{property.forSale ? `${formatAvax(property.priceWei)} AVAX` : "Not for sale"}</strong>
        </div>
      </div>
      <Link to={`/asset/${property.tokenId}`} className="mk-btn mk-btn-primary mk-btn-block">
        View details
      </Link>
    </div>
  </motion.div>
);

export default PropertyCard;
