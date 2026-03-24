const User = require("../models/user");
const listing = require("../models/listing");

module.exports.toggleWishlist = async (req, res) => {
    let { id } = req.params;
    let userId = req.user._id;

    // Find user and check if the listing is already in the wishlist
    let user = await User.findById(userId);
    
    // We use .equals() because we are comparing MongoDB ObjectIds
    let isLiked = user.wishlist.some(listingId => listingId.equals(id));

    if (isLiked) {
        // Remove if exists (Unlike)
        await User.findByIdAndUpdate(userId, { $pull: { wishlist: id } });
        req.flash("success", "Removed from wishlist");
    } else {
        // Add if not exists (Like)
        await User.findByIdAndUpdate(userId, { $push: { wishlist: id } });
        req.flash("success", "Added to wishlist");
    }

    res.redirect(`/listings/${id}`);
};