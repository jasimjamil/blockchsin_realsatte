// AddAsset.jsx

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaInfoCircle, FaUpload, FaPlus } from 'react-icons/fa';
import './addAsset.css';

const AddAsset = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        image: null,
        price: '',
        creator: '',
        royalties: '',
        category: '',
        collection: '',
        blockchain: 'Ethereum',
        tokenStandard: 'ERC-721',
        quantity: 1,
        properties: [],
        externalUrl: '',
        license: '',
        mintingStatus: 'Not Minted',
        auctionStart: '',
        auctionEnd: '',
        minimumBid: '',
        tags: '',
        paymentOption: 'full_crypto',
        cardPaymentAmount: '',
        cryptoPaymentAmount: '',
        proofOfPayment: null,
    });

    const [previewImage, setPreviewImage] = useState(null);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        setFormData({ ...formData, image: file });
        setPreviewImage(URL.createObjectURL(file));
    };

    const handleProofUpload = (e) => {
        const file = e.target.files[0];
        setFormData({ ...formData, proofOfPayment: file });
    };

    const handlePropertyAdd = () => {
        setFormData({
            ...formData,
            properties: [...formData.properties, { trait_type: '', value: '' }]
        });
    };

    const handlePropertyChange = (index, field, value) => {
        const updatedProperties = formData.properties.map((prop, i) =>
            i === index ? { ...prop, [field]: value } : prop
        );
        setFormData({ ...formData, properties: updatedProperties });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
        // Handle form submission logic here
    };

    return (
        <motion.div
            className="add-asset-container"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <h2>Tokenize Your Property</h2>
            <p className="description">Convert your real estate asset into a digital NFT on the blockchain.</p>
            <form onSubmit={handleSubmit}>
                <div className="form-grid">
                    <motion.div className="form-group" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1, duration: 0.5 }}>
                        <label htmlFor="title">Property Title <FaInfoCircle className="info-icon" title="Enter the official title of your property" /></label>
                        <input type="text" id="title" name="title" value={formData.title} onChange={handleInputChange} required />
                    </motion.div>

                    <motion.div className="form-group" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.5 }}>
                        <label htmlFor="description">Property Description <FaInfoCircle className="info-icon" title="Provide a detailed description of your property" /></label>
                        <textarea id="description" name="description" value={formData.description} onChange={handleInputChange} required />
                    </motion.div>

                    <motion.div className="form-group" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.5 }}>
                        <label htmlFor="image">Property Images <FaInfoCircle className="info-icon" title="Upload high-quality images of your property" /></label>
                        <div className="file-upload">
                            <FaUpload className="upload-icon" />
                            <input type="file" id="image" name="image" onChange={handleImageUpload} accept="image/*" required />
                            <span>Drag & Drop or Click to Upload</span>
                        </div>
                        {previewImage && <img src={previewImage} alt="Preview" className="image-preview" />}
                    </motion.div>

                    <motion.div className="form-group" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.5 }}>
                        <label htmlFor="price">Property Value (USD) <FaInfoCircle className="info-icon" title="Enter the current market value of your property" /></label>
                        <input type="number" id="price" name="price" value={formData.price} onChange={handleInputChange} step="0.01" required />
                    </motion.div>

                    <motion.div className="form-group" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, duration: 0.5 }}>
                        <label htmlFor="creator">Creator <FaInfoCircle className="info-icon" title="Enter the name of the property owner or creator" /></label>
                        <input type="text" id="creator" name="creator" value={formData.creator} onChange={handleInputChange} required />
                    </motion.div>

                    <motion.div className="form-group" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6, duration: 0.5 }}>
                        <label htmlFor="royalties">Royalties (%) <FaInfoCircle className="info-icon" title="Enter the percentage of royalties for future sales" /></label>
                        <input type="number" id="royalties" name="royalties" value={formData.royalties} onChange={handleInputChange} min="0" max="100" step="0.1" required />
                    </motion.div>

                    <motion.div className="form-group" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7, duration: 0.5 }}>
                        <label htmlFor="category">Category <FaInfoCircle className="info-icon" title="Select the category that best fits your property" /></label>
                        <select id="category" name="category" value={formData.category} onChange={handleInputChange} required>
                            <option value="">Select a category</option>
                            <option value="residential">Residential</option>
                            <option value="commercial">Commercial</option>
                            <option value="industrial">Industrial</option>
                            <option value="land">Land</option>
                        </select>
                    </motion.div>

                    <motion.div className="form-group" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8, duration: 0.5 }}>
                        <label htmlFor="collection">Collection <FaInfoCircle className="info-icon" title="Enter the name of the collection this property belongs to (optional)" /></label>
                        <input type="text" id="collection" name="collection" value={formData.collection} onChange={handleInputChange} />
                    </motion.div>

                    <motion.div className="form-group" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9, duration: 0.5 }}>
                        <label htmlFor="blockchain">Blockchain <FaInfoCircle className="info-icon" title="Select the blockchain network for tokenization" /></label>
                        <select id="blockchain" name="blockchain" value={formData.blockchain} onChange={handleInputChange} required>
                            <option value="Ethereum">Ethereum</option>
                            <option value="Binance">Binance Smart Chain</option>
                            <option value="Polygon">Polygon</option>
                        </select>
                    </motion.div>

                    <motion.div className="form-group" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.0, duration: 0.5 }}>
                        <label htmlFor="tokenStandard">Token Standard <FaInfoCircle className="info-icon" title="Select the token standard for your NFT" /></label>
                        <select id="tokenStandard" name="tokenStandard" value={formData.tokenStandard} onChange={handleInputChange} required>
                            <option value="ERC-721">ERC-721</option>
                            <option value="ERC-1155">ERC-1155</option>
                        </select>
                    </motion.div>

                    <motion.div className="form-group" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.1, duration: 0.5 }}>
                        <label htmlFor="quantity">Quantity <FaInfoCircle className="info-icon" title="Enter the number of tokens to be minted" /></label>
                        <input type="number" id="quantity" name="quantity" value={formData.quantity} onChange={handleInputChange} min="1" required />
                    </motion.div>

                    <motion.div className="form-group full-width" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2, duration: 0.5 }}>
                        <label>Properties <FaInfoCircle className="info-icon" title="Add custom properties to your NFT" /></label>
                        {formData.properties.map((prop, index) => (
                            <div key={index} className="property-inputs">
                                <input
                                    type="text"
                                    placeholder="Trait Type"
                                    value={prop.trait_type}
                                    onChange={(e) => handlePropertyChange(index, 'trait_type', e.target.value)}
                                />
                                <input
                                    type="text"
                                    placeholder="Value"
                                    value={prop.value}
                                    onChange={(e) => handlePropertyChange(index, 'value', e.target.value)}
                                />
                            </div>
                        ))}
                        <button type="button" onClick={handlePropertyAdd} className="add-property-btn">
                            <FaPlus /> Add Property
                        </button>
                    </motion.div>

                    <motion.div className="form-group" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.3, duration: 0.5 }}>
                        <label htmlFor="externalUrl">External URL <FaInfoCircle className="info-icon" title="Enter an external URL for more information about the property" /></label>
                        <input type="url" id="externalUrl" name="externalUrl" value={formData.externalUrl} onChange={handleInputChange} />
                    </motion.div>

                    <motion.div className="form-group" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.4, duration: 0.5 }}>
                        <label htmlFor="license">License <FaInfoCircle className="info-icon" title="Enter any license information for the property" /></label>
                        <input type="text" id="license" name="license" value={formData.license} onChange={handleInputChange} />
                    </motion.div>

                    <motion.div className="form-group" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.5, duration: 0.5 }}>
                        <label htmlFor="mintingStatus">Minting Status <FaInfoCircle className="info-icon" title="Select the current minting status of the NFT" /></label>
                        <select id="mintingStatus" name="mintingStatus" value={formData.mintingStatus} onChange={handleInputChange} required>
                            <option value="Not Minted">Not Minted</option>
                            <option value="Minted">Minted</option>
                            <option value="Minting on Sale">Minting on Sale</option>
                        </select>
                    </motion.div>

                    <motion.div className="form-group" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.6, duration: 0.5 }}>
                        <label htmlFor="auctionStart">Auction Start <FaInfoCircle className="info-icon" title="Set the start date and time for the auction" /></label>
                        <input type="datetime-local" id="auctionStart" name="auctionStart" value={formData.auctionStart} onChange={handleInputChange} />
                    </motion.div>

                    <motion.div className="form-group" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.7, duration: 0.5 }}>
                        <label htmlFor="auctionEnd">Auction End <FaInfoCircle className="info-icon" title="Set the end date and time for the auction" /></label>
                        <input type="datetime-local" id="auctionEnd" name="auctionEnd" value={formData.auctionEnd} onChange={handleInputChange} />
                    </motion.div>

                    <motion.div className="form-group" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.8, duration: 0.5 }}>
                        <label htmlFor="minimumBid">Minimum Bid <FaInfoCircle className="info-icon" title="Set the minimum bid amount for the auction" /></label>
                        <input type="number" id="minimumBid" name="minimumBid" value={formData.minimumBid} onChange={handleInputChange} step="0.001" />
                    </motion.div>

                    <motion.div className="form-group" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.9, duration: 0.5 }}>
                        <label htmlFor="tags">Tags <FaInfoCircle className="info-icon" title="Add relevant tags, separated by commas" /></label>
                        <input type="text" id="tags" name="tags" value={formData.tags} onChange={handleInputChange} placeholder="Separate tags with commas" />
                    </motion.div>

                    <motion.div className="form-group full-width" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.0, duration: 0.5 }}>
                        <label>Tokenization Payment Option <FaInfoCircle className="info-icon" title="Choose how you want to pay for tokenization" /></label>
                        <div className="payment-options">
                            <label className="radio-container">
                                <input
                                    type="radio"
                                    name="paymentOption"
                                    value="full_crypto"
                                    checked={formData.paymentOption === 'full_crypto'}
                                    onChange={handleInputChange}
                                />
                                <span className="radio-custom"></span>
                                Full Crypto Payment
                            </label>
                            <label className="radio-container">
                                <input
                                    type="radio"
                                    name="paymentOption"
                                    value="mixed_payment"
                                    checked={formData.paymentOption === 'mixed_payment'}
                                    onChange={handleInputChange}
                                />
                                <span className="radio-custom"></span>
                                Mixed Payment (Card/Cash + Crypto)
                            </label>
                        </div>
                    </motion.div>

                    {formData.paymentOption === 'mixed_payment' && (
                        <>
                            <motion.div className="form-group" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.1, duration: 0.5 }}>
                                <label htmlFor="cardPaymentAmount">Card/Cash Payment Amount (USD) <FaInfoCircle className="info-icon" title="Enter the amount you'll pay via card or cash" /></label>
                                <input
                                    type="number"
                                    id="cardPaymentAmount"
                                    name="cardPaymentAmount"
                                    value={formData.cardPaymentAmount}
                                    onChange={handleInputChange}
                                    step="0.01"
                                    required
                                />
                            </motion.div>

                            <motion.div className="form-group" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.2, duration: 0.5 }}>
                                <label htmlFor="cryptoPaymentAmount">Crypto Payment Amount (ETH) <FaInfoCircle className="info-icon" title="Enter the amount you'll pay in Ethereum" /></label>
                                <input
                                    type="number"
                                    id="cryptoPaymentAmount"
                                    name="cryptoPaymentAmount"
                                    value={formData.cryptoPaymentAmount}
                                    onChange={handleInputChange}
                                    step="0.001"
                                    required
                                />
                            </motion.div>

                            <motion.div className="form-group" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.3, duration: 0.5 }}>
                                <label htmlFor="proofOfPayment">Proof of Card/Cash Payment <FaInfoCircle className="info-icon" title="Upload a document proving your card/cash payment" /></label>
                                <div className="file-upload">
                                    <FaUpload className="upload-icon" />
                                    <input
                                        type="file"
                                        id="proofOfPayment"
                                        name="proofOfPayment"
                                        onChange={handleProofUpload}
                                        required
                                    />
                                    <span>Upload Proof of Payment</span>
                                </div>
                            </motion.div>
                        </>
                    )}
                </div>

                <motion.button
                    type="submit"
                    className="submit-btn"
                    whileHover={{ scale: 1.05, backgroundColor: "#3d30c3" }}
                    whileTap={{ scale: 0.95 }}
                >
                    Tokenize Property
                </motion.button>
            </form>
        </motion.div>
    );
};

export default AddAsset;
