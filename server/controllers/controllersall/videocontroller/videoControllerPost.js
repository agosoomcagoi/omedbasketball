"use strict";


const Video = require("../../../models/Video");

exports.postVideo = async (request, response) => { //** post video
  try {
    let videoFile;
    let videoUploadPath;
    let newVideoName;

    if (!request.files || Object.keys(request.files).length === 0) {
      console.log("File upload unsuccessful.");
    } else {
      videoFile = request.files.video;
      newVideoName = Date.now() + videoFile.name;
      videoUploadPath = require("path").resolve("./") + "/public/videos/uploads/" + newVideoName;

      videoFile.mv(videoUploadPath, function (error) {
        if (error) {
          request.flash("errorMessage", "Sorry! Video path not found."); // feedback flash message
          return response.redirect("/getvideo");
        }
      } );
    }

    try {
      const newVideo = new Video( {
        videotitle: request.body.videotitle,
        video: newVideoName
      } );

      await Video.create(newVideo);
      request.flash("successMessage", "Video uploaded successfully!"); // feedback flash message
      response.redirect("/getvideo");
    } catch (error) {
      request.flash("errorMessage", "Sorry! Video not uploaded. Please try again."); // feedback flash message
      response.redirect("/getvideo");
      console.log(error);
    }
  } catch (error) {
    request.flash("errorMessage", "Sorry! Something went wrong."); // feedback flash message
    response.redirect("/getdashboard");
    console.log(error);
  }
};