const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const bookingSchema = new Schema({
    checkIn:
    {
        type : Date,
        required : true
    },
    checkOut:
    {
        type : Date,
        required : true
    },
    listing: {
        type: Schema.Types.ObjectId,
        ref: "Listing"
    },
    guest: {
        type: Schema.Types.ObjectId,
        ref: "user" 
    },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Booking",bookingSchema);