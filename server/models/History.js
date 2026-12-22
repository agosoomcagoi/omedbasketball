"use strict";


const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const historySchema = new Schema( {
	historytextone: {
		type: String,
        trim: true,
		required: [true, "Is required!"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [5000, "Must not exceed 5000 characters!"]
	},
	historytexttwo: {
		type: String,
        trim: true,
		maxLength: [5000, "Must not exceed 5000 characters!"]
	},
	historytextthree: {
		type: String,
        trim: true,
		maxLength: [5000, "Must not exceed 5000 characters!"]
	},
	historytextfour: {
		type: String,
        trim: true,
		maxLength: [5000, "Must not exceed 5000 characters!"]
	},
	historyownername: {
		type: String,
        trim: true,
		required: [true, "Is required!"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [50, "Can not be more than 50 characters!"]
	},
	historyimage: {
		type: String,
        trim: true,
		required: [true, "Is required!"],
		maxLength: [200, "Must not exceed 200 characters!"]
	}
},
{ timestamps: true }
);

module.exports = mongoose.model("History", historySchema);