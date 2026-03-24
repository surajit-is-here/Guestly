const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose").default || require("passport-local-mongoose");

const user = new Schema({
    email:
    {
        type : String,
        required: true
    },
    wishlist: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Listing"
        }
    ]
});

user.plugin(passportLocalMongoose);

module.exports = mongoose.model("user",user);