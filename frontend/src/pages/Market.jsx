import React, { useState } from 'react';
import { Container, Row, Col, Input, Button, Dropdown, DropdownToggle, DropdownMenu, DropdownItem } from 'reactstrap';
import { motion } from 'framer-motion';
import Nftcard from '../components/UI/Nft-card/Nftcard.jsx';
import { NFT__DATA } from '../assets/data/data.js';
import './styles/market.css';
import Loader from '../components/Loader/Loader.jsx';

const Market = () => {
  const [search, setSearch] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [sortOption, setSortOption] = useState('Trending');
  const [isLoading, setIsLoading] = useState(true);

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  const handleMinPrice = (e) => {
    setMinPrice(e.target.value);
  };

  const handleMaxPrice = (e) => {
    setMaxPrice(e.target.value);
  };

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const handleSortOption = (option) => {
    setSortOption(option);
  };

  const filteredNfts = NFT__DATA.filter((nft) => {
    const titleMatch = nft.title.toLowerCase().includes(search.toLowerCase());
    const priceMatch = nft.currentBid >= (minPrice || 0) && nft.currentBid <= (maxPrice || Infinity);
    return titleMatch && priceMatch;
  });

  const sortedNfts = filteredNfts.sort((a, b) => {
    if (sortOption === 'Most Liked') {
      return b.likes - a.likes;
    } else if (sortOption === 'Trending') {
      return b.trendingScore - a.trendingScore;
    } else if (sortOption === 'Hot') {
      return b.hotnessScore - a.hotnessScore;
    }
    return 0;
  });

  // Simulating loading delay
  setTimeout(() => {
    setIsLoading(false);
  }, 2000);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {isLoading ? (
        <Loader />
      ) : (
        <Container className="mt-5">
          <Row>
            <Col lg="12" className="d-flex align-items-center justify-content-between mb-4" style={{ marginTop: '5%' }}>
              <motion.div 
                className="search"
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Input
                  type="text"
                  placeholder="Search NFTs..."
                  value={search}
                  onChange={handleSearch}
                  className="search-input"
                />
                <Button color="primary" className="search-btn">
                  <i className="ri-search-line"></i>
                </Button>
              </motion.div>
              <motion.div 
                className="filter d-flex align-items-center gap-4"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="price-range d-flex align-items-center gap-2">
                  <Input
                    type="number"
                    placeholder="Min"
                    value={minPrice}
                    onChange={handleMinPrice}
                    className="price-input"
                  />
                  <Input
                    type="number"
                    placeholder="Max"
                    value={maxPrice}
                    onChange={handleMaxPrice}
                    className="price-input"
                  />
                </div>
                <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
                  <DropdownToggle caret className="sort-dropdown">
                    {sortOption}
                  </DropdownToggle>
                  <DropdownMenu>
                    <DropdownItem onClick={() => handleSortOption('Most Liked')}>
                      Most Liked
                    </DropdownItem>
                    <DropdownItem onClick={() => handleSortOption('Trending')}>
                      Trending
                    </DropdownItem>
                    <DropdownItem onClick={() => handleSortOption('Hot')}>
                      Hot
                    </DropdownItem>
                  </DropdownMenu>
                </Dropdown>
              </motion.div>
            </Col>
          </Row>
          <Row>
            {sortedNfts.map((item) => (
              <Col key={item.id} lg="3" md="4" sm="6" className="mb-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <Nftcard item={item} />
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      )}
    </motion.div>
  );
};

export default Market;
