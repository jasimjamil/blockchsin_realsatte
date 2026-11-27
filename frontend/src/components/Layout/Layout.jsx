// components/Layout/Layout.js
import React from 'react';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import Routers from '../../routes/Routers';
import DemoBar from '../Milkiyat/DemoBar';

const Layout = ({ toggleSidebar }) => {
  return (
    <>
      <Header toggleSidebar={toggleSidebar} />
      <DemoBar />
      <div>
        <Routers />
      </div>
      <Footer />
    </>
  );
};

export default Layout;
