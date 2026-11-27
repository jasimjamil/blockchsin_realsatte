import React, { useState } from 'react';
import './App.css';
import Layout from './components/Layout/Layout';
import ProfileSidebar from './components/User/ProfileSidebar';
// import DustParticles from './components/Animation/Particles';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './theme.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <>
      {/* <DustParticles /> */}
      <ProfileSidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      <Layout toggleSidebar={toggleSidebar} />
      <ToastContainer position="bottom-right" theme="dark" autoClose={6000} />
    </>
  );
}

export default App;
