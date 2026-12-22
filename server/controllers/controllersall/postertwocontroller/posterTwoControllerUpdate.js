"use strict";


const Postertwo = require("../../../models/Postertwo");
const fs = require("fs");

exports.postPosterTwoUpdate = async (request, response) => { //** post postertwo update
  try {
    let postertwoId = request.params.id;
    let posterTwoImageFile;
    let posterTwoImageUploadPath;
    let newPosterTwoImageName;

    if (!request.files || Object.keys(request.files).length === 0) {
      console.log("File upload unsuccessful.");
    } else {
      fs.unlinkSync("./public/images/uploads/posters/" + request.body.postertwooldimage); // to remove the old image from the folder
      posterTwoImageFile = request.files.postertwoimage;
      newPosterTwoImageName = Date.now() + "_" + posterTwoImageFile.name;
      posterTwoImageUploadPath = require("path").resolve("./") + "/public/images/uploads/posters/" + newPosterTwoImageName;

      posterTwoImageFile.mv(posterTwoImageUploadPath, function (error) {
        if (error) {
          request.flash("errorMessage", "Sorry! Image path not found."); // feedback flash message
          return response.redirect(`/getpostertwoupdate/${postertwoId}`);
        }
      } );
    }

    const updatePostertwo = {
      postertwotext: request.body.postertwotext,
      postertwoimage: newPosterTwoImageName
    };

    await Postertwo.findByIdAndUpdate(postertwoId, updatePostertwo);
    request.flash("successMessage", "Poster Two updated successfully!"); // feedback flash message

    response.redirect(`/getpostertwoupdate/${postertwoId}`);
  } catch (error) {
    request.flash("errorMessage", "Sorry! Something went wrong."); // feedback flash message
    console.log(error);
    response.redirect("/getdashboard");
  }
};