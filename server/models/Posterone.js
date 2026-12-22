"use strict";


const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const posteroneSchema = new Schema( {
	posteronetext: {
		type: String,
        trim: true,
		required: [true, "Is required!"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [25, "Must not exceed 25 characters!"]
	},
	posteroneimage: {
		type: String,
        trim: true,
		required: [true, "Is required!"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [200, "Must not exceed 200 characters!"]
	}
},
{ timestamps: true }
);

module.exports = mongoose.model("Posterone", posteroneSchema);