module.exports.isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {

        //express session
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "You must be logged in to do that!");
        return res.redirect("/login");
    }
    // If authenticated, move to the next function (the actual route logic)
    next();
};

module.exports.saveRedirectUrl = (req,res,next)=>
{
    if(req.session.redirectUrl)
        res.locals.redirectUrl = req.session.redirectUrl;

    next();
}

// Checks that the logged-in user is the OWNER of the listing being edited/deleted.
// Must run AFTER isLoggedIn (so req.user is guaranteed to exist).
module.exports.isOwner = async (req, res, next) => {
    const Listing = require("../models/listing.js"); // required here to avoid circular require issues
    const { id } = req.params;

    const listing = await Listing.findById(id);

    if (!listing) {
        req.flash("error", "Listing not found!");
        return res.redirect("/listings");
    }

    if (!listing.owner.equals(req.user._id)) {
        req.flash("error", "You don't have permission to do that!");
        return res.redirect(`/listings/${id}`);
    }

    next();
};

// Checks that the logged-in user is the AUTHOR of the review being deleted.
// Must run AFTER isLoggedIn.
module.exports.isReviewAuthor = async (req, res, next) => {
    const Review = require("../models/review.js");
    const { reviewId, id } = req.params;

    const review = await Review.findById(reviewId);

    if (!review) {
        req.flash("error", "Review not found!");
        return res.redirect(`/listings/${id}`);
    }

    if (!review.author.equals(req.user._id)) {
        req.flash("error", "You don't have permission to do that!");
        return res.redirect(`/listings/${id}`);
    }

    next();
};