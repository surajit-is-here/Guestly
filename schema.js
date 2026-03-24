const Joi = require('joi');

//server side validation 

module.exports.listingSchema = Joi.object({
    listing: Joi.object({
        title: Joi.string().required().min(5),
        description: Joi.string().required(),
        location: Joi.string().required(),
        country: Joi.string().required().pattern(/^[A-Za-z\s]+$/), 
        price: Joi.number().required().min(0),
        image: Joi.object({
            url: Joi.string().allow("", null),
            filename: Joi.string().allow("", null)
        }).allow("", null) 
    }).required()
});

module.exports.reviewSchema = Joi.object({
    review: Joi.object({
        rating: Joi.number().required().min(1).max(5),
        comment: Joi.string().required()
    }).required()
});