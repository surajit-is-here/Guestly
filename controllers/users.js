const User = require("../models/user");
const Listing = require("../models/listing");
const Booking = require("../models/booking");
const Review = require("../models/review");


// Render Signup Form
module.exports.renderSignupForm = (req, res) => {
    res.render("users/signup.ejs");
};

// Signup Logic
module.exports.signup = async (req, res, next) => {
    try {
        let { username, email, password } = req.body;
        const newUser = new User({ email, username });
        const registeredUser = await User.register(newUser, password);

        // Automatically log in the user after signup
        req.login(registeredUser, (err) => {
            if (err) return next(err);
            req.flash("success", "Welcome to Guestly!");
            res.redirect("/listings");
        });
    } catch (e) {
        req.flash("error", e.message);
        res.redirect("/signup");
    }
};

// Render Login Form
module.exports.renderLoginForm = (req, res) => {
    res.render("users/login.ejs");
};

// Login Logic
module.exports.login = async (req, res) => {
    req.flash("success", "Welcome back to Guestly!");
    // Redirect to the page they were trying to access, or listings
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
};

// Logout Logic
module.exports.logout = (req, res, next) => {
    req.logout((err) => {
        if (err) return next(err);
        req.flash("success", "You are logged out!");
        res.redirect("/listings");
    });
};

//Dashboard
module.exports.renderDashboard = async (req, res) => {
    const userId = req.user._id;

    // 1. Fetch the user and turn those IDs into full Listing Objects
    const user = await User.findById(userId).populate("wishlist");

    // 2. Fetch other data in parallel
    const [myListings, myTrips, myReviews] = await Promise.all([
        Listing.find({ owner: userId }),
        Booking.find({ guest: userId }).populate("listing"),
        Review.find({ author: userId }).populate("listing")
    ]);

    // 3. Pass user.wishlist specifically to the view
    res.render("users/dashboard.ejs", { 
        myListings, 
        myTrips, 
        myReviews, 
        wishlist: user.wishlist 
    });
};