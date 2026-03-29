if(process.env.NODE_ENV!="production")
{
    require("dotenv").config();
}

const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const wishlistRouter = require("./Routes/wishlist.js");

// Models
const User = require("./models/user.js");

// Routes - Cleaned up imports
const listingRouter = require("./Routes/listing.js");
const reviewRouter = require("./Routes/review.js"); // Updated name for consistency
const userRouter = require("./Routes/user.js");

const app = express();

// --- 1. Database Connection ---
async function main() {
    await mongoose.connect(process.env.MONGO_URI);
}

main()
    .then(() => console.log("Connected to DB"))
    .catch((err) => console.log("DB Connection Error:", err));

// --- 2. Settings & Engines ---
app.engine('ejs', ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// --- 3. Middlewares ---
app.use(express.static(path.join(__dirname, "/public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));

// --- 4. Session Configuration ---
const sessionOptions = {
    secret: "mysupersecretcode",
    resave: false,
    saveUninitialized: true,
    cookie: {
        httpOnly: true, 
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
    }
};

app.use(session(sessionOptions));
app.use(flash());


app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// --- 5. Local Variables Middleware ---
app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
});

// --- 6. Routes ---

app.get("/", (req, res) => {
    res.redirect("/listings");
});

app.use("/listings/:id/reviews", reviewRouter); 
app.use("/listings/:id/wishlist", wishlistRouter);
app.use("/listings", listingRouter);
app.use("/", userRouter);

// --- 7. Error Handling ---
app.use((err, req, res, next) => {
    let { statusCode = 500, message = "Something went wrong!" } = err;
    res.status(statusCode).render("includes/error.ejs", { message });
});

// --- 8. Server Start ---
app.listen(3000, () => {
    console.log("Server listening on port 3000");
});