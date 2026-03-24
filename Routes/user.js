const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const userController = require("../controllers/users");
const { saveRedirectUrl } = require("../middleware/authentication.js");
const {isLoggedIn} = require("../middleware/authentication.js");

// Signup
router.route("/signup")
    .get(userController.renderSignupForm)
    .post(wrapAsync(userController.signup));

// Login
router.route("/login")
    .get(userController.renderLoginForm)
    .post(
        saveRedirectUrl, // Middleware to save the URL they wanted to visit
        passport.authenticate("local", {
            failureFlash: true,
            failureRedirect: "/login",
        }),
        userController.login
    );

// Logout
router.get("/logout", userController.logout);

//Dashboard
router.get("/dashboard", isLoggedIn, wrapAsync(userController.renderDashboard));

module.exports = router;