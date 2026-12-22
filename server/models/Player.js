"use strict";


const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const playerSchema = new Schema( {
	playername: {
		type: String,
        trim: true,
		required: [ true, "Name is required"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [50, "Can not be more than 50 characters!"]
	},
	playerdateofbirth: {
		type: Date,
        trim: true,
		minLength: [1, "Must be at least 1 character!"],
		required: [true, "Is required!"]
	},
	playerphonenumber: {
		type: Number,
        trim: true,
        unique: true,
		required: [true, "Is required!"],
		minLength: [10, "Must be at least 10 characters!"],
		maxLength: [15, "Can not be more than 15 characters!"]
	},
	playeremail: {
		type: String,
        trim: true,
        unique: true,
        lowercase: true,
		required: [true, "Is required!"],
		minLength: [5, "Must be at least 5 characters!"],
		maxLength: [50, "Can not be more than 50 characters!"]
	},
	playerfeet: {
		type: Number,
        trim: true,
		min: [0, "Cannot be negative"],
		max: [7, "Can't be above 7 feet"],
		required: [true, "Is required!"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [1, "Can not be more than 1 character!"]
	},
	playerinches: {
		type: Number,
        trim: true,
		min: [0, "Cannot be negative"],
		max: [11, "Can't be above 11 inches"],
		required: [true, "Is required!"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [2, "Can not be more than 2 characters!"]
	},
	playerweight: {
		type: Number,
        trim: true,
		min: [0, "Cannot be negative"],
		required: [true, "Is required!"],
		minLength: [2, "Must be at least 2 characters!"],
		maxLength: [3, "Can not be more than 3 characters!"]
	},
	playerposition: {
		type: String,
        trim: true,
		required: [true, "Position is required!"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [25, "Can not be more than 25 characters!"]
	},
	playernumber: {
		type: Number,
        trim: true,
		unique: [true, "Jersey number must be unique!"],
		min: [0, "Jersey number cannot be negative"],
		required: [true, "Is required!"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [2, "Can not be more than 2 characters!"]
	},
	playerjerseysize: {
		type: Number,
        trim: true,
		min: [0, "Cannot be negative"],
		required: [true, "Is required!"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [3, "Can not be more than 3 characters!"]
	},
	playertracksuitsize: {
		type: Number,
        trim: true,
		min: [0, "Cannot be negative"],
		required: [true, "Is required!"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [3, "Can not be more than 3 characters!"]
	},
	playershoesize: {
		type: Number,
        trim: true,
		min: [0, "Cannot be negative"],
		max: [70, "Can't be above 70"],
		required: [true, "Is required!"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [2, "Can not be more than 2 characters!"]
	},
	playerwingspan: {
		type: Number,
        trim: true,
		min: [0, "Cannot be negative"],
		required: [true, "Is required!"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [3, "Can not be more than 3 characters!"]
	},
	playerstandingreach: {
		type: Number,
        trim: true,
		min: [0, "Cannot be negative"],
		required: [true, "Is required!"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [3, "Can not be more than 3 characters!"]
	},
	playerexperience: {
		type: Number,
        trim: true,
		min: [0, "Cannot be negative"],
		required: [true, "Is required!"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [2, "Can not be more than 2 characters!"]
	},
	playerdatesigned: {
		type: Date,
        trim: true,
		minLength: [1, "Must be at least 1 character!"],
		required: [true, "Is required!"]
	},
	playerimage: {
		type: String,
        trim: true,
		required: [true, "Is required!"],
		maxLength: [200, "Must not exceed 200 characters!"]
	}
},
{ timestamps: true }
);

module.exports = mongoose.model("Player", playerSchema);