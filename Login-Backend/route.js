const express = require('express');
const { signup, login } = require('./controller');
const passport = require('passport');
const jwt = require('jsonwebtoken');
const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.get('/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

// Step 2: handle callback
router.get('/google/callback',
  passport.authenticate('google', { failureRedirect: '/' }),
  (req, res) => {
    // Generate JWT token for your app
    const token = jwt.sign(
      { id: req.user._id, email: req.user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    // ✅ Redirect with token in URL — adjust as needed!
    res.redirect(`http://localhost:3000?token=${token}`);
  }
);
module.exports = router;
