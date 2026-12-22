"use strict";


const Posterone = require("../../../models/Posterone");
const fs = require("fs");

exports.postPosterOne = async (request, response) => { //** post/upload Posterone
  try {
    let posterOneImageFile;
    let posterOneImageUploadPath;
    let newPosterOneImageName;

    if (!request.files || Object.keys(request.files).length === 0) {
      console.log("File upload unsuccessful.");
    } else {
      posterOneImageFile = request.files.posteroneimage;
      newPosterOneImageName = Date.now() + posterOneImageFile.name;
      posterOneImageUploadPath = require("path").resolve("./") + "/public/images/uploads/posters/" + newPosterOneImageName;
      
      posterOneImageFile.mv(posterOneImageUploadPath, function (error) {
        if (error) {
          request.flash("errorMessage", "Sorry! Image path not found."); // feedback flash message
          return response.redirect("/getposterone");
        }
      } );
    }

    try {
      const newPosterone = new Posterone( {
        posteronetext: request.body.posteronetext,
        posteroneimage: newPosterOneImageName
      } );
      
      await Posterone.create(newPosterone);
      request.flash("successMessage", "Posterone published successfully!"); // feedback flash message
      response.redirect("/getposterone");
    } catch (error) {
      request.flash( "errorMessage", "Sorry! Posterone not published. Please try again."); // feedback flash message
      response.redirect("/getposterone");
      console.log(error);
    }
  } catch (error) {
    request.flash("errorMessage", "Sorry! Something went wrong."); // feedback flash message
    console.log(error);
    response.redirect("/getdashboard");
  }
};