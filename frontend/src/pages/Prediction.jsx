import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Line, Bar } from 'react-chartjs-2';
import 'chart.js/auto';
import styles from './styles/prediction.module.css';

const Prediction = () => {
  const [location, setLocation] = useState('');
  const [city, setCity] = useState('');
  const [size, setSize] = useState('');
  const [type, setType] = useState('');
  const [chartData, setChartData] = useState(null);
  const [barChartData, setBarChartData] = useState(null);

  useEffect(() => {
    generateChartData();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Performing prediction for:', location, city, size, type);
    generateChartData();
  };

  const generateChartData = () => {
    const data = [
      { year: '2024', price: 500000 },
      { year: '2025', price: 550000 },
      { year: '2026', price: 600000 },
      { year: '2027', price: 650000 },
      { year: '2028', price: 700000 },
    ];

    setChartData({
      labels: data.map(d => d.year),
      datasets: [
        {
          label: 'Predicted Prices',
          data: data.map(d => d.price),
          fill: false,
          backgroundColor: '#23d5ab',
          borderColor: '#23d5ab',
          tension: 0.1,
        },
      ],
    });

    setBarChartData({
      labels: data.map(d => d.year),
      datasets: [
        {
          label: 'Yearly Predictions',
          data: data.map(d => d.price),
          backgroundColor: '#ff6b6b',
          borderColor: '#ff6b6b',
          borderWidth: 1,
        },
      ],
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 1 } },
  };

  const formVariants = {
    hidden: { y: -30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { delay: 0.5, duration: 1 } },
  };

  const chartVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { delay: 1, duration: 1 } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={styles.predictionContainer}
    >
      <h2 className={styles.title}>Property Price Prediction</h2>

      <motion.form
        variants={formVariants}
        initial="hidden"
        animate="visible"
        onSubmit={handleSubmit}
        className={styles.form}
      >
        <div className={styles.formGroup}>
          <label className={styles.label}>Location:</label>
          <motion.input
            whileFocus={{ scale: 1.1 }}
            whileHover={{ scale: 1.05 }}
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
            className={styles.input}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>City:</label>
          <motion.select
            whileFocus={{ scale: 1.1 }}
            whileHover={{ scale: 1.05 }}
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
            className={styles.select}
          >
            <option value="">Select a city</option>
            <option value="Karachi">Karachi</option>
            <option value="Lahore">Lahore</option>
            <option value="Islamabad">Islamabad</option>
            {/* Add more cities */}
          </motion.select>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Property Size (sq ft):</label>
          <motion.input
            whileFocus={{ scale: 1.1 }}
            whileHover={{ scale: 1.05 }}
            type="number"
            value={size}
            onChange={(e) => setSize(e.target.value)}
            required
            className={styles.input}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Property Type:</label>
          <motion.select
            whileFocus={{ scale: 1.1 }}
            whileHover={{ scale: 1.05 }}
            value={type}
            onChange={(e) => setType(e.target.value)}
            required
            className={styles.select}
          >
            <option value="">Select a type</option>
            <option value="plot">Plot</option>
            <option value="house">House</option>
          </motion.select>
        </div>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          type="submit"
          className={styles.button}
        >
          Predict Prices
        </motion.button>
      </motion.form>

      <motion.div
        variants={chartVariants}
        initial="hidden"
        animate="visible"
        className={styles.chartContainer}
      >
        {chartData ? (
          <div className={styles.chart}>
            <Line data={chartData} />
          </div>
        ) : (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 1 }} }>
            Loading chart...
          </motion.p>
        )}
        {barChartData ? (
          <div className={styles.chart}>
            <Bar data={barChartData} />
          </div>
        ) : (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 1 }} }>
            Loading chart...
          </motion.p>
        )}
      </motion.div>
    </motion.div>
  );
};

export default Prediction;