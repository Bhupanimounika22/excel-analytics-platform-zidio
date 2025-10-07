import { motion, useInView } from 'framer-motion';
import { gsap } from 'gsap';
import React, { useEffect, useRef } from 'react';
import { FaBrain, FaChartBar, FaDownload, FaFileExcel, FaHistory, FaUserShield } from 'react-icons/fa';
import './AnimatedLandingPage.css';

const AnimatedFeatures = () => {
  const featuresRef = useRef(null);
  const isInView = useInView(featuresRef, { once: false, amount: 0.2 });

  // GSAP animation for feature cards
  useEffect(() => {
    if (isInView && featuresRef.current) {
      const cards = featuresRef.current.querySelectorAll('.feature-card');
      
      gsap.fromTo(
        cards,
        { 
          opacity: 0, 
          y: 50,
          scale: 0.9
        },
        { 
          opacity: 1, 
          y: 0,
          scale: 1,
          stagger: 0.1,
          duration: 0.7,
          ease: "power2.out"
        }
      );
    }
  }, [isInView]);

  // Feature data
  const features = [
    {
      icon: FaFileExcel,
      title: "Excel File Support",
      description: "Upload any Excel file (.xls or .xlsx) with automatic data parsing and validation",
      color: "#2563eb"
    },
    {
      icon: FaChartBar,
      title: "2D & 3D Charts",
      description: "Generate interactive 2D and 3D charts with customizable X and Y axes selection",
      color: "#16a34a"
    },
    {
      icon: FaDownload,
      title: "Downloadable Graphs",
      description: "Export your charts in multiple formats (PNG, PDF, SVG) for presentations",
      color: "#f59e0b"
    },
    {
      icon: FaHistory,
      title: "Analysis History",
      description: "Track all your uploads and analysis with a comprehensive dashboard",
      color: "#8b5cf6"
    },
    {
      icon: FaBrain,
      title: "AI Insights",
      description: "Get smart insights and summary reports powered by advanced AI algorithms",
      color: "#ec4899"
    },
    {
      icon: FaUserShield,
      title: "Admin Management",
      description: "Complete user and data usage management with administrative controls",
      color: "#0891b2"
    }
  ];

  // Section header animation variants
  const headerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.7,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="features" className="features" ref={featuresRef}>
      <div className="container">
        <motion.div 
          className="section-header"
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
        >
          <h2 className="section-title">Powerful Features</h2>
          <p className="section-description">
            Everything you need to analyze and visualize your Excel data
          </p>
        </motion.div>
        
        <div className="features-grid">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            
            return (
              <div 
                className="feature-card" 
                key={index}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                data-aos-duration="800"
                data-aos-easing="ease-out"
              >
                <div className="feature-icon" style={{ background: `linear-gradient(135deg, ${feature.color}, ${adjustColor(feature.color, -20)})` }}>
                  <IconComponent />
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Helper function to darken/lighten a color
function adjustColor(color, amount) {
  return color;
  // This is a simplified version. In a real implementation, you would
  // convert the hex to RGB, adjust the values, and convert back to hex.
}

export default AnimatedFeatures;