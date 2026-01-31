const express = require('express');
const passport = require('../auth/google');
const router = express.Router();

// Google OAuth login
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

// Google OAuth callback
router.get('/google/callback', passport.authenticate('google', {
    failureRedirect: '/login',
    session: false
}), (req, res) => {
    // Thành công: trả về thông tin user hoặc token
    res.json({ user: req.user });
});

module.exports = router;
