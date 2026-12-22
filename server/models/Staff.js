"use strict";


const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const staffSchema = new Schema( {
	staffname: {
		type: String,
        trim: true,
		required: [true, "Name is required!"],
		minLength: [2, "Must be at least 2 characters!"],
		maxLength: [50, "Can not be more than 50 characters!"]
	},
	staffrole: {
		type: String,
		required: [true, "Role is required!"],
		minLength: [2, "Must be at least 2 characters!"],
		maxLength: [50, "Can not be more than 50 characters!"]
	},
	staffimage: {
		type: String,
        trim: true,
		required: [true, "Photo is required!"],
		maxLength: [200, "Must not exceed 200 characters!"]
	}
},
{ timestamps: true }
);

module.exports = mongoose.model("Staff", staffSchema);