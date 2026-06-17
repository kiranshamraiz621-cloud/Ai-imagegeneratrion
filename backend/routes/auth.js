const express = require('express');
const { register, loginWithPassword, requestOTP, loginWithOTP, forgotPassword, resetPassword } = require('../controllers/authController');
const router = express.Router();

router.post('/register', register);
router.post('/login/password', loginWithPassword);
router.post('/login/otp/request', requestOTP);
router.post('/login/otp/verify', loginWithOTP);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);

module.exports = router;