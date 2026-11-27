import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from 'framer-motion';

// Import your components
import Home from "../pages/Home";
import Contact from "../pages/Contact";
import Create from "../pages/Create";
import EditProfile from "../pages/EditProfile";
import Market from "../pages/Market";
import NFTDetails from "../pages/NFTDetails";
import SellerProfile from "../pages/SellerProfile";
import Wallet from "../pages/Wallet";
import Login from "../components/loginsignup/Login";
import SignUp from "../components/loginsignup/SignUp";
import Uploaddata from "../components/UI/UploadData/Uploaddata";
import Contactpage from "../components/Contactpage/Contactpage";
import Particles from "../components/Animation/Particles";
import Prediction from "../pages/Prediction";
import Profile from "../components/User/profile";
import Asset from "../components/User/asset";
import ShowDetails from "../components/User/showDetail"; 
import AddAsset from "../components/User/addAsset";
import TokenizedAssets from "../components/User/TokenizedAssets";
import PendingAssets from "../components/User/pendingAssets";
import Verify from "../pages/Verify";
import Registrar from "../pages/Registrar";
import Certificate from "../pages/Certificate";

const Routers = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/market" element={<Market />} />
        <Route path="/wallet" element={<Wallet />} />
        <Route path="/create" element={<Create />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/sellerprofile" element={<SellerProfile />} />
        <Route path="/nftdetails" element={<NFTDetails />} />
        <Route path="/editprofile" element={<EditProfile />} />
        <Route path="/market/:id" element={<NFTDetails />} />
        <Route path="/uploaddata" element={<Uploaddata />} />
        <Route path="/contactpage" element={<Contactpage />} />
        <Route path="/particles" element={<Particles />} />
        <Route path="/prediction" element={<Prediction />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/assets" element={<Asset />} />
        <Route path="/asset/:id" element={<ShowDetails />} /> 
        <Route path="/addasset" element={<AddAsset />} /> 
        <Route path="/tokenized-assets" element={<Asset />} /> 
        <Route path="/pending-assets" element={<PendingAssets />} /> 
        <Route path="/verify" element={<Verify />} />
        <Route path="/registrar" element={<Registrar />} />
        <Route path="/certificate/:id" element={<Certificate />} />
        <Route path="*" element={<NotFound />} />
        
      </Routes>
    </AnimatePresence>
  );
};

const NotFound = () => (
  <div>
    <h1>404: Page Not Found</h1>
    <p>The page you're looking for doesn't exist.</p>
  </div>
);

export default Routers;

