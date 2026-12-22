"use strict";


const jwt = require("jsonwebtoken");

exports.identifier = (request, response, next) => {
	let token;
	
	if (request.headers.client === "not-browser") {
		token = request.headers.authorization; //try to get the token
	} else {
		token = request.cookies["Authorization"]; // try to get the token from the cookies
	}

	if (!token) {
		request.flash("errorMessage", "Sorry! You're not authorized, please login."); // feedback flash message
      	return response.redirect("/admin");
	}

	try {
		const adminToken = token.split(" ")[1];
		const jwtVerified = jwt.verify(adminToken, process.env.JWT_TOKEN_SECRET);
		if (jwtVerified) {
			request.admin = jwtVerified;
			next();
		} else {
			throw new Error("Token Error!");
		}
	} catch (error) {
		console.log(error);
	}
};