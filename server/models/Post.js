"use strict";


const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const postSchema = new Schema( {
	postauthor: {
		type: String,
        trim: true,
		required: [true, "Is required!"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [50, "Must not exceed 50 characters!"]
	},
	postheading: {
		type: String,
        trim: true,
		required: [true, "Is required!"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [100, "Must not exceed 100 characters!"]
	},
	slug: {
		type: String
	},
	postbody: {
		type: String,
        trim: true,
		required: [true, "Is required!"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [1250, "Must not exceed 1250 characters!"]
	},
	postimage: {
		type: String,
        trim: true,
		required: [true, "Is required!"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [200, "Must not exceed 200 characters!"]
	}
},
{ timestamps: true }
);

module.exports = mongoose.model("Post", postSchema);