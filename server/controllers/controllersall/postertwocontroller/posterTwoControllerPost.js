"use strict";


const Postertwo = require("../../../models/Postertwo");
const fs = require("fs");

exports.postPosterTwo = async (request, response) => { //** post/upload Postertwo
  try {
    let posterTwoImageFile;
    let posterTwoImageUploadPath;
    let newPosterTwoImageName;

    if (!request.files || Object.keys(request.files).length === 0) {
      console.log("File upload unsuccessful.");
    } else {
      posterTwoImageFile = request.files.postertwoimage;
      newPosterTwoImageName = Date.now() + posterTwoImageFile.name;
      posterTwoImageUploadPath = require("path").resolve("./") + "/public/images/uploads/posters/" + newPosterTwoImageName;
      
      posterTwoImageFile.mv(posterTwoImageUploadPath, function (error) {
        if (error) {
          request.flash("errorMessage", "Sorry! Image path not found."); // feedback flash message
          return response.redirect("/getpostertwo");
        }
      } );
    }

    try {
      const newPostertwo = new Postertwo( {
        postertwotext: request.body.postertwotext,
        postertwoimage: newPosterTwoImageName
      } );

      await Postertwo.create(newPostertwo);
      request.flash("successMessage", "Postertwo published successfully!"); // feedback flash message
      response.redirect("/getpostertwo");
    } catch (error) {
      request.flash( "errorMessage", "Sorry! Postertwo not published. Please try again."); // feedback flash message
      response.redirect("/getpostertwo");
      console.log(error);
    }
  } catch (error) {
    request.flash("errorMessage", "Sorry! Something went wrong."); // feedback flash message
    console.log(error);
    response.redirect("/getdashboard");
  }
};