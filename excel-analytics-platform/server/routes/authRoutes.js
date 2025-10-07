import express from 'express';
import jwt from 'jsonwebtoken';
import passport from 'passport';
import { loginUser, registerUser } from '../controllers/authController.js';

const router = express.Router();

//  REGISTER Route
router.post('/register', registerUser);

// ✅ LOGIN Route
router.post('/login', loginUser);

// OAuth status check endpoint
router.get('/auth/status', (req, res) => {
  res.json({
    google: !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET),
    message: 'OAuth status check'
  });
});

// Google OAuth route
router.get('/auth/google', (req, res, next) => {
  console.log('Google OAuth route accessed');
  console.log('Available strategies:', Object.keys(passport._strategies || {}));
  
  if (!passport._strategies || !passport._strategies.google) {
    console.error('Google strategy not found');
    return res.status(500).json({ message: 'Google OAuth strategy not loaded' });
  }
  
  passport.authenticate('google', { scope: ['profile', 'email'] })(req, res, next);
});

router.get('/auth/google/callback', (req, res, next) => {
  console.log('Google OAuth callback accessed');
  passport.authenticate('google', {
    failureRedirect: 'http://localhost:3000/login',
    session: false,
  })(req, res, next);
}, (req, res) => {
  try {
    // Generate JWT token
    const token = jwt.sign({ id: req.user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    
    // Redirect to frontend with token
    res.redirect(`http://localhost:3000/oauth-success?token=${token}&user=${encodeURIComponent(JSON.stringify({
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
    }))}`);
  } catch (error) {
    console.error('Error in Google OAuth callback:', error);
    res.redirect('http://localhost:3000/login?error=oauth_failed');
  }
});

export default router;
