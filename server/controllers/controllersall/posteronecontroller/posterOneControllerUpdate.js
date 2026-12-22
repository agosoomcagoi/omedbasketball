"use strict";


const Posterone = require("../../../models/Posterone");
const fs = require("fs");

exports.postPosterOneUpdate = async (request, response) => { //** post posterone update
  try {
    let posteroneId = request.params.id;
    let posterOneImageFile;
    let posterOneImageUploadPath;
    let newPosterOneImageName;

    if (!request.files || Object.keys(request.files).length === 0) {
      console.log("File upload unsuccessful.");
    } else {
      fs.unlinkSync("./public/images/uploads/posters/" + request.body.posteroneoldimage); // to remove the old image from the folder
      posterOneImageFile = request.files.posteroneimage;
      newPosterOneImageName = Date.now() + "_" + posterOneImageFile.name;
      posterOneImageUploadPath = require("path").resolve("./") + "/public/images/uploads/posters/" + newPosterOneImageName;

      posterOneImageFile.mv(posterOneImageUploadPath, function (error) {
        if (error) {
          request.flash("errorMessage", "Sorry! Image path not found."); // feedback flash message
          return response.redirect(`/getposteroneupdate/${posteroneId}`);
        }
      } );
    }

    const updatePosterone = {
      posteronetext: request.body.posteronetext,
      posteroneimage: newPosterOneImageName
    };

    await Posterone.findByIdAndUpdate(posteroneId, updatePosterone);
    request.flash("successMessage", "Poster One updated successfully!"); // feedback flash message

    response.redirect(`/getposteroneupdate/${posteroneId}`);
  } catch (error) {
    request.flash("errorMessage", "Sorry! Something went wrong."); // feedback flash message
    console.log(error);
    response.redirect("/getdashboard");
  }
};