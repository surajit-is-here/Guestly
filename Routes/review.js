const express = require("express");
const router = express.Router({ mergeParams: true }); // Crucial for getting the listing ID
const wrapAsync = require("../utils/wrapAsync.js");
const { validateReview } = require("../middleware/validateReview.js");
const { isLoggedIn, isReviewAuthor } = require("../middleware/authentication.js");

const reviewController = require("../controllers/reviews");

// POST Review Route
router.post("/", isLoggedIn, validateReview, wrapAsync(reviewController.createReview));

// DELETE Review Route
router.delete("/:reviewId", isLoggedIn, isReviewAuthor, wrapAsync(reviewController.destroyReview));

module.exports = router;