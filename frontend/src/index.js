import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { HashRouter as Router } from "react-router-dom";
import { WalletProvider } from "./context/WalletContext";
import { TxProvider } from "./context/TxContext";
import "bootstrap/dist/css/bootstrap.css";
import "remixicon/fonts/remixicon.css";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Router>
      <WalletProvider>
        <TxProvider>
          <App />
        </TxProvider>
      </WalletProvider>
    </Router>
  </React.StrictMode>
);
