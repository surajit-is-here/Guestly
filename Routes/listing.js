const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isOwner } = require("../middleware/authentication.js");
const { validateListing } = require("../middleware/validateListing.js");

// Models
const booking = require("../models/booking.js");

// Import Controller
const listingController = require("../controllers/listing.js");

// Cloudinary & Multer Setup
const multer = require("multer");
const { cloudinary, storage } = require("../cloudConfig.js");
const upload = multer({ storage });

// --- ROUTES ---

// INDEX and CREATE
router.route("/")
    .get(wrapAsync(listingController.index))
    .post(
        isLoggedIn, 
        upload.array("listing[image]", 5), // Multer MUST come before Validation
        validateListing, 
        wrapAsync(listingController.createListing)
    );

// NEW (Render Form)
router.get("/new", isLoggedIn, listingController.renderNewForm);

// SHOW, UPDATE, and DELETE
router.route("/:id")
    .get(wrapAsync(listingController.showListing))
    .put(
        isLoggedIn,
        isOwner,
        upload.array("listing[image]", 5), // Added for multi-image updates
        validateListing, 
        wrapAsync(listingController.updateListing)
    )
    .delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));

// EDIT (Render Form)
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.renderEditForm));

// --- BOOKING ROUTE ---
router.post("/:id/bookings", isLoggedIn, wrapAsync(async (req, res) => {
    let { id } = req.params;
    let newBooking = new booking(req.body.booking);
    newBooking.listing = id;
    newBooking.guest = req.user._id;
    await newBooking.save();
    req.flash("success", "Reservation successful!");
    res.redirect("/dashboard");
}));

module.exports = router;