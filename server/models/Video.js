"use strict";


const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const videoSchema = new Schema( {
	videotitle: {
		type: String,
        trim: true,
		required: [true, "Is required!"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [100, "Must not exceed 100 characters!"]
	},
	video: {
		type: String,
        trim: true,
		required: [true, "Is required!"],
		minLength: [1, "Must be at least 1 character!"],
		maxLength: [200, "Must not exceed 200 characters!"]
	}
},
{ timestamps: true }
);

module.exports = mongoose.model("Video", videoSchema);