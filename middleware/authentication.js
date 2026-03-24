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