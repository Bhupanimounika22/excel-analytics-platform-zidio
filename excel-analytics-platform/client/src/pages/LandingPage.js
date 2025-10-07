import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "../styles/LandingPage.css";

function LandingPage() {
  const heroRef = useRef(null);
  const featuresRef = useRef(null);

  useEffect(() => {
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    // Observe elements
    if (heroRef.current) observer.observe(heroRef.current);
    if (featuresRef.current) observer.observe(featuresRef.current);

    // Cleanup
    return () => observer.disconnect();
  }, []);

  return (
    <div className="landing-wrapper">
      {/* Animated Background */}
      <div className="animated-bg">
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
          <div className="shape shape-5"></div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="hero-section" ref={heroRef}>
        <div className="hero-content">
          <div className="hero-left">
            <div className="hero-badge">
              <span>✨ AI-Powered Analytics</span>
            </div>
            <h1 className="hero-title">
              Transform Your Excel Data<br />
              <span className="brand-name gradient-text">Into Insights</span>
            </h1>
            <p className="hero-sub">
              Upload Excel files, visualize with interactive charts, get AI-powered insights, and download beautiful reports — all in one smart platform.
            </p>
            <div className="landing-buttons">
              <Link to="/register">
                <button className="btn register-btn primary-btn">
                  <span>Get Started Free</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </Link>
              <Link to="/login">
                <button className="btn login-btn secondary-btn">
                  <span>Login</span>
                </button>
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">10K+</span>
                <span className="stat-label">Files Processed</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Happy Users</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">99.9%</span>
                <span className="stat-label">Uptime</span>
              </div>
            </div>
          </div>
          <div className="hero-right">
            {/* Enhanced SVG Illustration with animations */}
            <div className="hero-illustration">
              <svg className="hero-svg" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="cardGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#667eea" />
                    <stop offset="100%" stopColor="#764ba2" />
                  </linearGradient>
                  <linearGradient id="chartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#0ea5e9" />
                  </linearGradient>
                </defs>
                
                {/* Floating background elements */}
                <circle className="floating-circle" cx="50" cy="50" r="20" fill="#e0f2fe" opacity="0.6" />
                <circle className="floating-circle" cx="350" cy="80" r="15" fill="#bae6fd" opacity="0.8" />
                <circle className="floating-circle" cx="30" cy="200" r="25" fill="#7dd3fc" opacity="0.5" />
                
                {/* Main dashboard mockup */}
                <rect className="dashboard-card" x="80" y="60" width="240" height="160" rx="20" fill="url(#cardGradient)" />
                <rect x="90" y="70" width="220" height="140" rx="15" fill="#fff" />
                
                {/* Chart elements */}
                <rect className="chart-bar chart-bar-1" x="110" y="120" width="20" height="60" rx="4" fill="url(#chartGradient)" />
                <rect className="chart-bar chart-bar-2" x="140" y="100" width="20" height="80" rx="4" fill="url(#chartGradient)" />
                <rect className="chart-bar chart-bar-3" x="170" y="110" width="20" height="70" rx="4" fill="url(#chartGradient)" />
                <rect className="chart-bar chart-bar-4" x="200" y="90" width="20" height="90" rx="4" fill="url(#chartGradient)" />
                <rect className="chart-bar chart-bar-5" x="230" y="105" width="20" height="75" rx="4" fill="url(#chartGradient)" />
                <rect className="chart-bar chart-bar-6" x="260" y="95" width="20" height="85" rx="4" fill="url(#chartGradient)" />
                
                {/* Data points */}
                <circle className="data-point data-point-1" cx="120" cy="115" r="4" fill="#0ea5e9" />
                <circle className="data-point data-point-2" cx="150" cy="95" r="4" fill="#0ea5e9" />
                <circle className="data-point data-point-3" cx="180" cy="105" r="4" fill="#0ea5e9" />
                <circle className="data-point data-point-4" cx="210" cy="85" r="4" fill="#0ea5e9" />
                <circle className="data-point data-point-5" cx="240" cy="100" r="4" fill="#0ea5e9" />
                <circle className="data-point data-point-6" cx="270" cy="90" r="4" fill="#0ea5e9" />
                
                {/* Connection lines */}
                <path className="connection-line" d="M120 115 L150 95 L180 105 L210 85 L240 100 L270 90" 
                      stroke="#38bdf8" strokeWidth="2" fill="none" strokeDasharray="5,5" />
                
                {/* Upload indicator */}
                <rect x="100" y="85" width="30" height="20" rx="4" fill="#10b981" />
                <path d="M110 95 L115 90 L120 95" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                
                {/* AI indicator */}
                <circle cx="280" cy="85" r="12" fill="#8b5cf6" />
                <text x="280" y="90" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">AI</text>
              </svg>
              
              {/* Floating elements around illustration */}
              <div className="floating-icons">
                <div className="floating-icon icon-1">📊</div>
                <div className="floating-icon icon-2">📈</div>
                <div className="floating-icon icon-3">🤖</div>
                <div className="floating-icon icon-4">⚡</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" ref={featuresRef}>
        <div className="section-header">
          <div className="section-badge">
            <span>🚀 Features</span>
          </div>
          <h2>Why Choose AnalyseEx?</h2>
          <p className="section-subtitle">Everything you need to transform your Excel data into actionable insights</p>
        </div>
        <div className="features-grid">
          <div className="feature-card" data-aos="fade-up" data-aos-delay="100">
            <div className="feature-icon-wrapper">
              <span className="feature-icon">📤</span>
              <div className="icon-bg"></div>
            </div>
            <h4>Easy Excel Upload</h4>
            <p>Drag & drop or select Excel files for instant analysis. Support for .xlsx, .xls formats up to 10MB.</p>
            <div className="feature-arrow">→</div>
          </div>
          <div className="feature-card" data-aos="fade-up" data-aos-delay="200">
            <div className="feature-icon-wrapper">
              <span className="feature-icon">📊</span>
              <div className="icon-bg"></div>
            </div>
            <h4>Interactive Charts</h4>
            <p>Visualize your data with beautiful 2D & 3D charts. Bar, line, pie, scatter plots and more.</p>
            <div className="feature-arrow">→</div>
          </div>
          <div className="feature-card" data-aos="fade-up" data-aos-delay="300">
            <div className="feature-icon-wrapper">
              <span className="feature-icon">🤖</span>
              <div className="icon-bg"></div>
            </div>
            <h4>AI-Powered Insights</h4>
            <p>Get smart, actionable insights from your data automatically using advanced AI algorithms.</p>
            <div className="feature-arrow">→</div>
          </div>
          <div className="feature-card" data-aos="fade-up" data-aos-delay="400">
            <div className="feature-icon-wrapper">
              <span className="feature-icon">⬇️</span>
              <div className="icon-bg"></div>
            </div>
            <h4>Export & Share</h4>
            <p>Download charts as PNG/PDF and reports to share with your team. One-click sharing options.</p>
            <div className="feature-arrow">→</div>
          </div>
          <div className="feature-card" data-aos="fade-up" data-aos-delay="500">
            <div className="feature-icon-wrapper">
              <span className="feature-icon">🕒</span>
              <div className="icon-bg"></div>
            </div>
            <h4>Upload History</h4>
            <p>Access your previous uploads and analyses anytime. Never lose your important data insights.</p>
            <div className="feature-arrow">→</div>
          </div>
          <div className="feature-card" data-aos="fade-up" data-aos-delay="600">
            <div className="feature-icon-wrapper">
              <span className="feature-icon">🔒</span>
              <div className="icon-bg"></div>
            </div>
            <h4>Secure & Private</h4>
            <p>Your data is encrypted and never shared without your consent. Enterprise-grade security.</p>
            <div className="feature-arrow">→</div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section">
        <div className="section-header">
          <div className="section-badge">
            <span>⚡ Process</span>
          </div>
          <h2>How It Works</h2>
          <p className="section-subtitle">Get insights from your Excel data in just 3 simple steps</p>
        </div>
        <div className="steps-container">
          <div className="step-item" data-aos="fade-right" data-aos-delay="100">
            <div className="step-number">1</div>
            <div className="step-content">
              <h3>Upload Your Excel File</h3>
              <p>Simply drag and drop your Excel file or click to browse. We support all major Excel formats.</p>
            </div>
            <div className="step-illustration">
              <div className="upload-animation">
                <div className="file-icon">📄</div>
                <div className="upload-arrow">↑</div>
              </div>
            </div>
          </div>
          <div className="step-item" data-aos="fade-left" data-aos-delay="200">
            <div className="step-number">2</div>
            <div className="step-content">
              <h3>AI Analyzes Your Data</h3>
              <p>Our advanced AI processes your data and identifies patterns, trends, and key insights automatically.</p>
            </div>
            <div className="step-illustration">
              <div className="ai-animation">
                <div className="brain-icon">🧠</div>
                <div className="processing-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          </div>
          <div className="step-item" data-aos="fade-right" data-aos-delay="300">
            <div className="step-number">3</div>
            <div className="step-content">
              <h3>Get Beautiful Visualizations</h3>
              <p>View interactive charts, download reports, and share insights with your team instantly.</p>
            </div>
            <div className="step-illustration">
              <div className="chart-animation">
                <div className="chart-bars">
                  <div className="bar bar-1"></div>
                  <div className="bar bar-2"></div>
                  <div className="bar bar-3"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials/Trust Section */}
      <section className="testimonials-section">
        <h2>Trusted by Data-Driven Teams</h2>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="testimonial-quote">“AnalyseEx made our reporting 10x faster and more insightful!”</div>
            <div className="testimonial-user">
              <img src="/assets/profile.png" alt="User" />
              <span>Mounika B., Software Developer</span>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-quote">“The AI insights are a game changer for our business decisions.”</div>
            <div className="testimonial-user">
              <img src="/assets/profile.png" alt="User" />
              <span>Aditya M., Operations Lead</span>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-quote">“Super easy to use, and the charts look amazing!”</div>
            <div className="testimonial-user">
              <img src="/assets/profile.png" alt="User" />
              <span>Fatima K., Product Manager</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-content">
          <span className="footer-brand">AnalyseEx</span>
          <span>© {new Date().getFullYear()} All rights reserved.</span>
          <span>
            <a href="/login">Login</a> | <a href="/register">Register</a>
          </span>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
