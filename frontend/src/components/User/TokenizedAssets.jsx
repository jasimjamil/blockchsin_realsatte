import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Modal } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEthereum, FaHeart, FaExpand } from 'react-icons/fa';
import './TokenizedAssets.css';

const TokenizedAssets = () => {
  const [assets, setAssets] = useState([]);
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    // Simulating API call to fetch assets
    const fetchAssets = async () => {
      const mockAssets = [
        { id: 1, name: 'Cosmic Voyage #1', image: 'https://picsum.photos/id/1/300/300', price: '0.5', likes: 120 },
        { id: 2, name: 'Digital Dreams #7', image: 'https://picsum.photos/id/20/300/300', price: '0.8', likes: 85 },
        { id: 3, name: 'Neon Nights #3', image: 'https://picsum.photos/id/30/300/300', price: '1.2', likes: 210 },
        { id: 4, name: 'Abstract Realms #5', image: 'https://picsum.photos/id/40/300/300', price: '0.6', likes: 95 },
        { id: 5, name: 'Pixel Paradise #2', image: 'https://picsum.photos/id/50/300/300', price: '1.5', likes: 150 },
        { id: 6, name: 'Ethereal Echoes #9', image: 'https://picsum.photos/id/60/300/300', price: '2.0', likes: 180 },
      ];
      setAssets(mockAssets);
    };

    fetchAssets();
  }, []);

  const handleAssetClick = (asset) => {
    setSelectedAsset(asset);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedAsset(null);
  };

  return (
    <div className="tokenized-assets">
      <Container>
        <h1 className="section-title">My Tokenized Assets</h1>
        <Row>
          {assets.map((asset, index) => (
            <Col key={asset.id} xs={12} sm={6} md={4} lg={3}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="asset-card" onClick={() => handleAssetClick(asset)}>
                  <div className="asset-image-container">
                    <Card.Img variant="top" src={asset.image} alt={asset.name} />
                    <div className="asset-overlay">
                      <FaExpand className="expand-icon" />
                    </div>
                  </div>
                  <Card.Body>
                    <Card.Title>{asset.name}</Card.Title>
                    <div className="asset-details">
                      <span className="asset-price"><FaEthereum /> {asset.price} ETH</span>
                      <span className="asset-likes"><FaHeart /> {asset.likes}</span>
                    </div>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>

      <AnimatePresence>
        {showModal && selectedAsset && (
          <Modal show={showModal} onHide={handleCloseModal} centered>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
            >
              <Modal.Header closeButton>
                <Modal.Title>{selectedAsset.name}</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <img src={selectedAsset.image} alt={selectedAsset.name} className="img-fluid" />
                <div className="asset-modal-details">
                  <p><strong>Price:</strong> <FaEthereum /> {selectedAsset.price} ETH</p>
                  <p><strong>Likes:</strong> <FaHeart /> {selectedAsset.likes}</p>
                </div>
              </Modal.Body>
              <Modal.Footer>
                <Button variant="secondary" onClick={handleCloseModal}>Close</Button>
                <Button variant="primary">Buy Now</Button>
              </Modal.Footer>
            </motion.div>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TokenizedAssets;
