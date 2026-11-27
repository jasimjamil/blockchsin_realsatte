import React, { useState } from 'react';
import { Container, Row, Col, Form } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaUser, FaBirthdayCake, FaGraduationCap, FaBriefcase, FaGlobe, FaTwitter, FaLinkedin, FaGithub, FaLanguage, FaCog, FaEthereum, FaPaintBrush, FaFileContract, FaCamera } from 'react-icons/fa';
import './profile.css';

const Profile = () => {
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'johndoe@example.com',
    phone: '+1 234 567 8900',
    address: '0x1234...5678',
    profileImage: 'https://example.com/profile-image.jpg',
    birthday: '1990-01-01',
    education: 'Bachelor of Fine Arts',
    occupation: 'Digital Artist',
    bio: 'Passionate about creating unique NFT artworks and exploring blockchain technology.',
    website: 'https://johndoe-nft.com',
    twitter: '@johndoe_nft',
    linkedin: 'linkedin.com/in/johndoe-nft',
    github: 'github.com/johndoe-nft',
    languages: 'English, Spanish',
    skills: 'Digital Art, Smart Contracts, Blockchain',
    interests: 'NFTs, Crypto Art, DeFi',
    totalNFTs: 25,
    totalSales: '50 ETH',
    favoriteArtStyle: 'Abstract Digital',
    preferredBlockchain: 'Ethereum'
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUser(prevUser => ({
      ...prevUser,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Updated user:', user);
    setIsEditing(false);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUser(prevUser => ({
          ...prevUser,
          profileImage: reader.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const MotionInput = motion(Form.Control);
  const MotionTextArea = motion(Form.Control);

  return (
    <div className="profile-page">
      <Container>
        <motion.div
          className="profile-card"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Row>
            <Col md={4}>
              <motion.div
                className="profile-image-container"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <img src={user.profileImage} alt={user.name} className="profile-image" />
                {isEditing && (
                  <label htmlFor="profile-image-upload" className="image-upload-label">
                    <FaCamera />
                    <input
                      id="profile-image-upload"
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      style={{ display: 'none' }}
                    />
                  </label>
                )}
              </motion.div>
              <motion.h2
                className="user-name"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {isEditing ? (
                  <MotionInput
                    type="text"
                    name="name"
                    value={user.name}
                    onChange={handleInputChange}
                    className="form-input"
                  />
                ) : (
                  user.name
                )}
              </motion.h2>
              <motion.p
                className="user-occupation"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {isEditing ? (
                  <MotionInput
                    type="text"
                    name="occupation"
                    value={user.occupation}
                    onChange={handleInputChange}
                    className="form-input"
                  />
                ) : (
                  user.occupation
                )}
              </motion.p>
            </Col>
            <Col md={8}>
              <motion.div
                className="profile-details"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col md={6}>
                      <ProfileField
                        icon={<FaEnvelope />}
                        label="Email"
                        name="email"
                        value={user.email}
                        isEditing={isEditing}
                        onChange={handleInputChange}
                      />
                      <ProfileField
                        icon={<FaPhone />}
                        label="Phone"
                        name="phone"
                        value={user.phone}
                        isEditing={isEditing}
                        onChange={handleInputChange}
                      />
                      <ProfileField
                        icon={<FaMapMarkerAlt />}
                        label="Wallet Address"
                        name="address"
                        value={user.address}
                        isEditing={isEditing}
                        onChange={handleInputChange}
                      />
                      <ProfileField
                        icon={<FaBirthdayCake />}
                        label="Birthday"
                        name="birthday"
                        value={user.birthday}
                        isEditing={isEditing}
                        onChange={handleInputChange}
                        type="date"
                      />
                    </Col>
                    <Col md={6}>
                      <ProfileField
                        icon={<FaGraduationCap />}
                        label="Education"
                        name="education"
                        value={user.education}
                        isEditing={isEditing}
                        onChange={handleInputChange}
                      />
                      <ProfileField
                        icon={<FaGlobe />}
                        label="Website"
                        name="website"
                        value={user.website}
                        isEditing={isEditing}
                        onChange={handleInputChange}
                      />
                      <ProfileField
                        icon={<FaTwitter />}
                        label="Twitter"
                        name="twitter"
                        value={user.twitter}
                        isEditing={isEditing}
                        onChange={handleInputChange}
                      />
                      <ProfileField
                        icon={<FaLinkedin />}
                        label="LinkedIn"
                        name="linkedin"
                        value={user.linkedin}
                        isEditing={isEditing}
                        onChange={handleInputChange}
                      />
                    </Col>
                  </Row>
                  <ProfileField
                    icon={<FaUser />}
                    label="Bio"
                    name="bio"
                    value={user.bio}
                    isEditing={isEditing}
                    onChange={handleInputChange}
                    as="textarea"
                    rows={3}
                  />
                  <Row>
                    <Col md={6}>
                      <ProfileField
                        icon={<FaPaintBrush />}
                        label="Total NFTs Created"
                        name="totalNFTs"
                        value={user.totalNFTs}
                        isEditing={isEditing}
                        onChange={handleInputChange}
                        type="number"
                      />
                      <ProfileField
                        icon={<FaEthereum />}
                        label="Total Sales"
                        name="totalSales"
                        value={user.totalSales}
                        isEditing={isEditing}
                        onChange={handleInputChange}
                      />
                    </Col>
                    <Col md={6}>
                      <ProfileField
                        icon={<FaPaintBrush />}
                        label="Favorite Art Style"
                        name="favoriteArtStyle"
                        value={user.favoriteArtStyle}
                        isEditing={isEditing}
                        onChange={handleInputChange}
                      />
                      <ProfileField
                        icon={<FaFileContract />}
                        label="Preferred Blockchain"
                        name="preferredBlockchain"
                        value={user.preferredBlockchain}
                        isEditing={isEditing}
                        onChange={handleInputChange}
                      />
                    </Col>
                  </Row>
                  <div className="button-group">
                    {isEditing ? (
                      <>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="btn btn-gradient"
                          type="submit"
                        >
                          Save Changes
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="btn btn-outline"
                          onClick={() => setIsEditing(false)}
                        >
                          Cancel
                        </motion.button>
                      </>
                    ) : (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="btn btn-gradient"
                        onClick={() => setIsEditing(true)}
                      >
                        Edit Profile
                      </motion.button>
                    )}
                  </div>
                </Form>
              </motion.div>
            </Col>
          </Row>
        </motion.div>
      </Container>
    </div>
  );
};

const ProfileField = ({ icon, label, name, value, isEditing, onChange, as, rows, type }) => {
  const MotionInput = motion(as === "textarea" ? Form.Control : Form.Control);

  return (
    <Form.Group className="profile-field">
      <Form.Label>
        {icon} {label}
      </Form.Label>
      <AnimatePresence mode="wait">
        {isEditing ? (
          <MotionInput
            key="input"
            type={type || "text"}
            name={name}
            value={value}
            onChange={onChange}
            as={as}
            rows={rows}
            className="form-input"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        ) : (
          <motion.p
            key="text"
            className="field-value"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {value}
          </motion.p>
        )}
      </AnimatePresence>
    </Form.Group>
  );
};

export default Profile;
