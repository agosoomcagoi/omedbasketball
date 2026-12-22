"use strict";


const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const scheduleSchema = new Schema( {
	scheduleopponent: {
		type: String,
        trim: true,
		required: [true, "Is required!"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [25, "Must not exceed 25 characters!"]
	},
	scheduleopponentimage: {
		type: String,
        trim: true,
		required: [true, "Is required!"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [200, "Must not exceed 200 characters!"]
	},
	scheduledatetime: {
		type: Date,
		required: [true, "Is required!"],
		minLength: [1, "Must be at least 1 character!"]
	},
	schedulearena: {
		type: String,
		required: [true, "Is required!"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [25, "Must not exceed 25 characters!"]
	},
	schedulehomeaway: {
		type: String,
		required: [true, "Is required!"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [25, "Must not exceed 25 characters!"]
	},
	schedulegametype: {
		type: String,
		required: [true, "Is required!"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [20, "Must not exceed 25 characters!"]
	},
	scheduletv: {
		type: String,
		required: [true, "Is required!"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [15, "Must not exceed 25 characters!"]
	},
	scheduleradio: {
		type: String,
		required: [true, "Is required!"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [15, "Must not exceed 25 characters!"]
	},
	scheduleteamscores: {
		type: Number,
        trim: true,
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [3, "Must not exceed 3 characters!"],
		min: [0, "Must be a positive number"],
		max: [300, "Can not exceed 300"]
	},
	scheduleopponentscores: {
		type: Number,
        trim: true,
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [3, "Must not exceed 3 characters!"],
		min: [0, "Must be a positive number"],
		max: [300, "Can not exceed 300"]
	}
},
{ timestamps: true }
);

module.exports = mongoose.model("Schedule", scheduleSchema);