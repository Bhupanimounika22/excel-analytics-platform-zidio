import { motion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import React, { useEffect, useRef } from 'react';
import { FaChartBar, FaPlay, FaUpload } from 'react-icons/fa';
import './AnimatedLandingPage.css';

const AnimatedHero = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  // Parallax effect values
  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // GSAP animation for the dashboard preview
  useEffect(() => {
    const dashboardPreview = document.querySelector('.dashboard-preview');
    
    if (dashboardPreview) {
      gsap.fromTo(
        dashboardPreview,
        { y: 100, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1,
          delay: 0.5,
          ease: "power3.out"
        }
      );
    }
  }, []);

  // Text animation variants
  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  // Button animation variants
  const buttonVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.5,
        delay: 0.3,
        ease: "easeOut"
      }
    },
    hover: { 
      scale: 1.05,
      boxShadow: "0 10px 25px rgba(37, 99, 235, 0.5)",
      transition: { 
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    tap: { 
      scale: 0.95
    }
  };

  // Floating animation for the dashboard
  const floatingAnimation = {
    y: [0, -15, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      repeatType: "reverse",
      ease: "easeInOut"
    }
  };

  return (
    <section className="hero" ref={heroRef}>
      <motion.div 
        className="hero-background"
        style={{ y, opacity }}
      />
      <div className="container">
        <div className="hero-content">
          <motion.div 
            className="hero-text"
            initial="hidden"
            animate="visible"
            variants={textVariants}
          >
            <motion.h1 
              className="hero-title"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Transform Your Excel Data into 
              <motion.span 
                className="highlight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              > Interactive Insights</motion.span>
            </motion.h1>
            
            <motion.p 
              className="hero-description"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              A powerful platform for uploading Excel files (.xls or .xlsx), analyzing data, 
              and generating interactive 2D and 3D charts. Get AI-powered insights and 
              manage your data analytics history all in one place.
            </motion.p>
            
            <div className="hero-buttons">
              <motion.button 
                className="btn btn-primary btn-large pulse-animation"
                variants={buttonVariants}
                initial="hidden"
                animate="visible"
                whileHover="hover"
                whileTap="tap"
              >
                <FaUpload /> Upload Excel File
              </motion.button>
              
              <motion.button 
                className="btn btn-secondary btn-large"
                variants={buttonVariants}
                initial="hidden"
                animate="visible"
                whileHover="hover"
                whileTap="tap"
                transition={{ delay: 0.5 }}
              >
                <FaPlay /> Watch Demo
              </motion.button>
            </div>
            
            <motion.div 
              className="hero-stats"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              {[
                { number: "10K+", label: "Files Analyzed" },
                { number: "50K+", label: "Charts Generated" },
                { number: "99.9%", label: "Uptime" }
              ].map((stat, index) => (
                <motion.div 
                  key={index}
                  className="stat"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 + (index * 0.1) }}
                >
                  <span className="stat-number">{stat.number}</span>
                  <span className="stat-label">{stat.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="hero-visual"
            animate={floatingAnimation}
          >
            <div className="dashboard-preview">
              <div className="preview-header">
                <div className="preview-tabs">
                  <span className="tab active">Dashboard</span>
                  <span className="tab">Analytics</span>
                  <span className="tab">Charts</span>
                </div>
              </div>
              <div className="preview-content">
                <div className="chart-placeholder">
                  <FaChartBar className="chart-icon" />
                  <p>Interactive Charts</p>
                </div>
                <div className="data-grid">
                  <div className="grid-row header">
                    <span>Metric</span>
                    <span>Performance</span>
                  </div>
                  <div className="grid-row">
                    <span>Sales Growth</span>
                    <span className="status-up">↗ +12%</span>
                  </div>
                  <div className="grid-row">
                    <span>Revenue Growth</span>
                    <span className="status-up">↗ +8%</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AnimatedHero;