if(process.env.NODE_ENV!="production")
    {
        require("dotenv").config();
    }

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

// Connection string
const MONGO_URL = process.env.MONGO_URI;

main()
    .then(() => {
        console.log("connected to DB");
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    // 1. Delete any existing listings so we don't have duplicates
    await Listing.deleteMany({});
    //2. Insert Owner

    initData.data = initData.data.map((obj)=>({...obj,owner: "69b461de7e1b565db9709899"}));
    // 3. Insert the data from our data.js file
    await Listing.insertMany(initData.data);
    
    console.log("data was initialized");
};

// Execute the init function
initDB();