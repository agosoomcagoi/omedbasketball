"use strict";


const Joi = require("joi");

//! ADMIN REGISTRATION
exports.schedulePostSchema = Joi.object( {
	scheduleopponent: Joi.string().min(2).max(50).required(),
	scheduledatetime: Joi.string().max(100).required(),
	schedulearena: Joi.string().min(2).max(50).required(),
	schedulehomeaway: Joi.string().min(10).max(50).required(),
	schedulegametype: Joi.string().min(5).max(20).required(),
	scheduletv: Joi.string().min(2).max(25).required(),
	scheduleradio: Joi.string().min(2).max(25).required(),
	scheduleopponentimage: Joi.string().min(1).max(50).required(),
} );

//! ADMIN LOGIN
exports.scheduleUpdateSchema = Joi.object( {
	scheduleopponent: Joi.string().min(2).max(50).required(),
	scheduledatetime: Joi.string().max(100).required(),
	schedulearena: Joi.string().min(2).max(50).required(),
	schedulehomeaway: Joi.string().min(10).max(50).required(),
	schedulegametype: Joi.string().min(5).max(20).required(),
	scheduletv: Joi.string().min(2).max(25).required(),
	scheduleradio: Joi.string().min(2).max(25).required(),
	scheduleopponentimage: Joi.string().min(1).max(50).required(),

	//TODO other inputs to be added
} );