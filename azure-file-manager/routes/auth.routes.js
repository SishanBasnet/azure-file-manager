const express = require("express");
const router = express.Router();

const authController = require("../controllers/auth.controller");

// Display login page
router.get("/login", (req, res) => {
    res.render("login");
});

// Handle login
router.post("/login", authController.login);

// Handle logout
router.post("/logout", authController.logout);

// Display registration page
router.get("/register", (req, res) => {
    res.render("register");
});

// Handle registration
router.post("/register", authController.register);

// Display email verification page
router.get("/verify-otp", (req, res) => {
    res.render("verify-otp", {
        email: ""
    });
});

// Handle OTP verification
router.post("/verify-otp", authController.verifyOtp);

module.exports = router;