"use strict";


const Joi = require("joi");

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

//? NOTE: Password must be at least 5 characters long, include at least one digit, lowercase, uppercase and special character;
//? special characters: #_@$!%*?^+()-&=


// Example Usage in a route handler (e.g., Express)
// router.post('/register', (req, res) => {
//   const { error, value } = schema.validate(req.body);
  
//   if (error) {
//     return res.status(400).json({ message: error.details[0].message });
//   }
  
//   // If validation passes, process the user data
//   // ...
//   res.status(200).json({ message: 'Registration successful!' });
// });