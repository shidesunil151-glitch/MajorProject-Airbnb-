const mongoose = require('mongoose');
const { Schema } = require("mongoose");
const Review = require("./Review.js");
const { required } = require('joi');


const listingSchema = mongoose.Schema({
    title : {
        type : String
    },
    descryption : {
        type : String 
    },
    image: {
        url: String,
        filename : String
    },
    price : {
        type : Number
    },
    location : {
        type : String
    },
    country : {
        type : String
    },
    reviews: [
        {
        type: Schema.Types.ObjectId,
        ref : "Review",
        },
    ],
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
    }, 
    geometry :  {
    type: {
      type: String, // Don't do `{ location: { type: String } }`
      enum: ['Point'], // 'location.type' must be 'Point'
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    },
    },
    category: {
        type: [String], 
        enum: ["ALL","Trending", "Rooms", "Iconic City", "Mountains", "Castles", "Amazing Pools", "Camping", "Farms", "Arctic", "Boats", "Domes"], 
        required : true
    }
}) ;

listingSchema.post("findOneAndDelete", async (listing) => {
    if (listing) {
        await Review.deleteMany({ _id: { $in: listing.reviews } });
    }
})

const Listing = mongoose.model("Listing" , listingSchema);
module.exports = Listing;

