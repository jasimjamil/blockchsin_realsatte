import React, { useState } from 'react';
import './App.css';
import Layout from './components/Layout/Layout';
import ProfileSidebar from './components/User/ProfileSidebar';
// import DustParticles from './components/Animation/Particles';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';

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
    </>
  );
}

export default App;
