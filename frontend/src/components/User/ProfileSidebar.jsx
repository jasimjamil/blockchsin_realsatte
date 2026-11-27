// ProfileSidebar.js
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUser, faCubes, faCoins, faPlus, faClock, faHistory, 
  faChevronLeft, faChevronRight, faCog, faSignOutAlt, faBell
} from '@fortawesome/free-solid-svg-icons';
import './ProfileSidebar.css';

const ProfileSidebar = ({ isOpen, toggleSidebar }) => {
  const location = useLocation();
  const [notifications, setNotifications] = useState(3); // Example notification count

  const sidebarVariants = {
    open: { 
      x: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30
      }
    },
    closed: { 
      x: '-100%',
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30
      }
    },
  };

  const listVariants = {
    open: {
      transition: { staggerChildren: 0.07, delayChildren: 0.2 }
    },
    closed: {
      transition: { staggerChildren: 0.05, staggerDirection: -1 }
    }
  };

  const itemVariants = {
    open: {
      y: 0,
      opacity: 1,
      transition: {
        y: { stiffness: 1000, velocity: -100 }
      }
    },
    closed: {
      y: 50,
      opacity: 0,
      transition: {
        y: { stiffness: 1000 }
      }
    }
  };

  const menuItems = [
    { to: "/profile", icon: faUser, text: "Profile" },
    { to: "/assets", icon: faCubes, text: "Assets" },
    { to: "/tokenized-assets", icon: faCoins, text: "Tokenized Assets" },
    { to: "/addasset", icon: faPlus, text: "Add Asset" },
    { to: "/pending-assets", icon: faClock, text: "Pending Assets" },
    { to: "/history", icon: faHistory, text: "History" },
    { to: "/settings", icon: faCog, text: "Settings" },
    { to: "/notifications", icon: faBell, text: "Notifications", count: notifications },
  ];

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="profile-sidebar"
            initial="closed"
            animate="open"
            exit="closed"
            variants={sidebarVariants}
          >
            <div className="sidebar-header">
              <motion.img 
                src="path_to_user_avatar.jpg" 
                alt="User Avatar" 
                className="user-avatar"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              />
              <h2>Welcome, User!</h2>
              <p>Manage your assets and profile</p>
            </div>

            <nav>
              <motion.ul variants={listVariants}>
                {menuItems.map((item, index) => (
                  <motion.li key={index} variants={itemVariants}>
                    <motion.div
                      whileHover={{ scale: 1.05, x: 10 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Link 
                        to={item.to} 
                        onClick={toggleSidebar}
                        className={location.pathname === item.to ? 'active' : ''}
                      >
                        <FontAwesomeIcon icon={item.icon} /> 
                        {item.text}
                        {item.count && <span className="notification-badge">{item.count}</span>}
                      </Link>
                    </motion.div>
                  </motion.li>
                ))}
              </motion.ul>
            </nav>

            <motion.div 
              className="logout-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FontAwesomeIcon icon={faSignOutAlt} /> Logout
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button 
        className="profile-sidebar-toggle-btn"
        onClick={toggleSidebar}
        animate={{
          x: isOpen ? 300 : 0,
          rotate: isOpen ? 180 : 0
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 30
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <FontAwesomeIcon icon={isOpen ? faChevronLeft : faChevronRight} />
      </motion.button>
    </>
  );
};

export default ProfileSidebar;
