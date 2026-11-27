// components/Layout/Layout.js
import React from 'react';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import Routers from '../../routes/Routers';

const Layout = ({ toggleSidebar }) => {
  return (
    <>
      <Header toggleSidebar={toggleSidebar} />
      <div>
        <Routers />
      </div>
      <Footer />
    </>
  );
};

export default Layout;
