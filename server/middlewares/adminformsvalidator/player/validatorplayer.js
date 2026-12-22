"use strict";


const Joi = require("joi");
const { isBefore, subYears } = require("date-fns");

const isAdult = (value, helpers) => { // to validate age: must be at least 18 years old
	const cutoffDate = subYears(new Date(), 18); // Date 18 years ago
	
	if (isBefore(new Date(value), cutoffDate)) {
		return value; // Valid: date is before or exactly the cutoff date (user is 18+)
	} else {
		return helpers.message("User must be at least 18 years old."); // Invalid: user is under 18
	}
};

//! PLAYER AGE (Date Of Birth)
const ageSchema = Joi.object( {
	// .iso() Ensures input is in ISO 8601 format (e.g., 'YYYY-MM-DD')
	dob: Joi.date().iso().required().custom(isAdult, "Adult Age Validation") // Apply the custom validation function
} );

//! ADMIN REGISTRATION
exports.signupSchema = Joi.object( {
	adminname: Joi.string().min(5).max(50).required().email({ tlds: { allow: ["com", "net"] } } ),
	adminpassword: Joi.string().required().pattern(new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^a-zA-Z0-9\s]).{5,}$"))
} );

//! ADMIN LOGIN
exports.signinSchema = Joi.object( {
	adminname: Joi.string().min(5).max(50).required().email( { tlds: { allow: ["com", "net"] } } ),
	adminpassword: Joi.string().required().pattern(new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^a-zA-Z0-9\s]).{5,}$"))
} );

//! ADMIN FORGOT PASSWORD
exports.acceptFPCodeSchema = Joi.object( {
	adminname: Joi.string().min(5).max(50).required().email({ tlds: { allow: ["com", "net"] } }),
	admincode: Joi.number().required(),
	adminnewpassword: Joi.string().required().pattern(new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^a-zA-Z0-9\s]).{5,}$"))
} );