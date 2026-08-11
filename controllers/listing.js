const Listing = require("../models/listing");

// INDEX
module.exports.index = async (req, res) => {
    const listingsPerPage = 8;
    const page = Math.max(1, parseInt(req.query.page) || 1);

    const totalListings = await Listing.countDocuments({});
    const totalPages = Math.ceil(totalListings / listingsPerPage);

    const allListings = await Listing.find({})
        .skip((page - 1) * listingsPerPage)
        .limit(listingsPerPage);

    res.render("listings/index.ejs", { allListings, currentPage: page, totalPages });
};

// NEW (Render Form)
module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};

// CREATE
module.exports.createListing = async (req, res) => {
    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;

    // Check if files exist and map them to the image array
    if (req.files && req.files.length > 0) {
        newListing.image = req.files.map((file) => ({
            url: file.path,
            filename: file.filename
        }));
    }

    await newListing.save();
    req.flash("success", "New Listing Created Successfully!");
    res.redirect("/listings");
};

// SHOW
module.exports.showListing = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id)
        .populate({ path: "reviews", populate: { path: "author" } })
        .populate("owner");

    if (!listing) {
        req.flash("error", "Listing not found!");
        return res.redirect("/listings");
    }

    // Calculate Average Rating
    let avgRating = 0;
    if (listing.reviews.length > 0) {
        let sum = listing.reviews.reduce((acc, curr) => acc + curr.rating, 0);
        avgRating = (sum / listing.reviews.length).toFixed(1); // 1 decimal place
    }

    res.render("listings/show.ejs", { listing, avgRating });
};

// EDIT (Render Form)
module.exports.renderEditForm = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error", "Listing not found!");
        return res.redirect("/listings");
    }
    res.render("listings/edit.ejs", { listing });
};

// UPDATE
module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
    
    let listing = await Listing.findById(id);
    
    if (!listing) {
        req.flash("error", "Listing not found!");
        return res.redirect("/listings");
    }

    Object.assign(listing, req.body.listing);

    if (req.files && req.files.length > 0) {
        let newImages = req.files.map((file) => ({
            url: file.path,
            filename: file.filename
        }));
        
        // Push new images into the existing array
        listing.image.push(...newImages);
    }

    // Save the document (This triggers validation and updates the DB)
    await listing.save();

    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);
};

// DELETE
module.exports.destroyListing = async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing Deleted!");
    res.redirect("/listings");
};