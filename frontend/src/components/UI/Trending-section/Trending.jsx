import React from 'react';
import "./Trending.css";
import { Container, Row, Col } from "reactstrap";
import { NFT__DATA } from '../../../assets/data/data';
import Nftcard from '../Nft-card/Nftcard';
import { motion } from 'framer-motion';

const Trending = ({ setincrease }) => {
  return (
    <section>
      <Container>
        <Row>
          <Col lg='12' className='mb-5'>
            <h3 className='trending__title'>Trending</h3>
          </Col>
          {NFT__DATA.slice(0, 8).map((item) => (
            <Col lg='3' md='4' sm='6' key={item.id} className='mb-4'>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Nftcard item={item} />
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Trending;
