import { motion } from 'framer-motion';
import React from 'react';
import { FaFacebook, FaFileExcel, FaGithub, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa';
import './AnimatedLandingPage.css';

const AnimatedFooter = () => {
  // Footer animation variants
  const footerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        duration: 0.8,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  // Footer links data
  const footerLinks = [
    {
      title: "Product",
      links: [
        { name: "Features", url: "#features" },
        { name: "Pricing", url: "#pricing" },
        { name: "Tutorials", url: "#tutorials" },
        { name: "Releases", url: "#releases" }
      ]
    },
    {
      title: "Company",
      links: [
        { name: "About Us", url: "#about" },
        { name: "Careers", url: "#careers" },
        { name: "Contact", url: "#contact" },
        { name: "Partners", url: "#partners" }
      ]
    },
    {
      title: "Resources",
      links: [
        { name: "Blog", url: "#blog" },
        { name: "Documentation", url: "#docs" },
        { name: "Community", url: "#community" },
        { name: "Help Center", url: "#help" }
      ]
    }
  ];

  // Social media links
  const socialLinks = [
    { icon: FaTwitter, url: "#twitter" },
    { icon: FaLinkedin, url: "#linkedin" },
    { icon: FaFacebook, url: "#facebook" },
    { icon: FaInstagram, url: "#instagram" },
    { icon: FaGithub, url: "#github" }
  ];

  return (
    <motion.footer 
      className="footer"
      variants={footerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.1 }}
    >
      <div className="container">
        <div className="footer-content">
          <motion.div 
            className="footer-section main-section"
            variants={itemVariants}
          >
            <div className="footer-logo">
              <FaFileExcel className="logo-icon" />
              <span className="logo-text">ExcelAnalytics</span>
            </div>
            <p className="footer-description">
              Transform your Excel data into powerful insights with our advanced analytics platform.
            </p>
            <div className="social-links">
              {socialLinks.map((social, index) => {
                const SocialIcon = social.icon;
                return (
                  <motion.a 
                    key={index} 
                    href={social.url}
                    className="social-link"
                    whileHover={{ scale: 1.2, color: "#2563eb" }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <SocialIcon />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {footerLinks.map((section, index) => (
            <motion.div 
              key={index} 
              className="footer-section"
              variants={itemVariants}
            >
              <h4 className="footer-title">{section.title}</h4>
              <ul className="footer-links">
                {section.links.map((link, linkIndex) => (
                  <motion.li 
                    key={linkIndex}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <a href={link.url}>{link.name}</a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="footer-bottom"
          variants={itemVariants}
        >
          <div className="copyright">
            &copy; {new Date().getFullYear()} ExcelAnalytics. All rights reserved.
          </div>
          <div className="footer-bottom-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#cookies">Cookie Policy</a>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default AnimatedFooter;