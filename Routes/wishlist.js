const express = require("express");
const router = express.Router({ mergeParams: true });
const wishlistController = require("../controllers/wishlist");
const { isLoggedIn } = require("../middleware/authentication");
const wrapAsync = require("../utils/wrapAsync");

router.post("/", isLoggedIn, wrapAsync(wishlistController.toggleWishlist));

module.exports = router;