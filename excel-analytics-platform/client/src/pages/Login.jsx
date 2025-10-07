import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/AuthPage.css";
import { authAPI } from "../utils/api";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [oauthStatus, setOauthStatus] = useState({ google: false });

  useEffect(() => {
    // Check OAuth status when component mounts
    const checkOAuthStatus = async () => {
      try {
        const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:5001'}/api/users/auth/status`);
        const data = await response.json();
        setOauthStatus(data);
      } catch (error) {
        console.error('Failed to check OAuth status:', error);
      }
    };
    checkOAuthStatus();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    
    try {
      const res = await authAPI.login(form);
      
      // Store token and user data
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      
      // Remember me functionality
      if (rememberMe) {
        localStorage.setItem("rememberMe", "true");
        localStorage.setItem("userEmail", form.email);
      } else {
        localStorage.removeItem("rememberMe");
        localStorage.removeItem("userEmail");
      }
      
      // Redirect based on role
      if (res.data.user.role === 'admin') {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    if (!oauthStatus.google) {
      setError('Google OAuth is not configured. Please use email/password login.');
      return;
    }
    try {
      window.location.href = `${process.env.REACT_APP_API_URL || 'http://localhost:5001'}/api/users/auth/google`;
    } catch (error) {
      console.error('Google OAuth not available:', error);
      setError('Google login is not available at the moment.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <form className="auth-form" onSubmit={handleSubmit}>
          <h2>Welcome Back</h2>
          <p className="auth-subtitle">Sign in to your AnalyseEx account</p>
          
          {error && <div className="error-message">{error}</div>}
          
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email address"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-options">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span className="checkmark"></span>
              Remember me
            </label>
            
            <Link to="/forgot-password" className="forgot-password">
              Forgot Password?
            </Link>
          </div>

          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? "Signing In..." : "Sign In"}
          </button>

          <div className="divider">
            <span>or</span>
          </div>

          <div className="social-login">
            <button 
              type="button" 
              className={`social-button google ${!oauthStatus.google ? 'disabled' : ''}`} 
              onClick={handleGoogleLogin}
              disabled={!oauthStatus.google}
            >
              <span className="social-icon">🔍</span>
              {oauthStatus.google ? 'Continue with Google' : 'Google Login (Not Configured)'}
            </button>
          </div>

          <p className="auth-footer">
            Don't have an account? <Link to="/register">Create Account</Link>
          </p>
        </form>
      </div>

      <div className="auth-right">
        <div className="auth-hero">
          <h3>AnalyseEx Analytics Platform</h3>
          <p>Transform your data into actionable insights with our powerful Excel analytics tools.</p>
          
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">10K+</div>
              <div className="stat-label">Files Analyzed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50K+</div>
              <div className="stat-label">Charts Generated</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">99.9%</div>
              <div className="stat-label">Uptime</div>
            </div>
          </div>

          <div className="testimonial">
            <p>"AnalyseEx has revolutionized how we handle our data analysis. The AI insights are incredibly accurate!"</p>
            <div className="testimonial-author">
              <strong>Sarah Johnson</strong>
              <span>Data Analyst, TechCorp</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
