"use strict";


const Video = require("../../../models/Video");
const fs = require("fs");

exports.deleteVideo = async (request, response) => { //! delete video
  try {
    const videoId = request.params.id;
    
    const deletingVideo = await Video.findOneAndDelete( {_id: videoId} ); // find the video from the database

    const { video } = deletingVideo;
    
    if (video) {
      const videoPath = require("path").resolve("./") + "/public/videos/uploads/" + video;
      fs.unlinkSync(videoPath);
    } else {
      request.flash("errorMessage", "Sorry! Video path not found."); // feedback flash message
      return response.redirect("/getvideosadmin");
    }

    request.flash("successMessage", "Video deleted successfully!"); // feedback flash message
    response.redirect("/getvideosadmin");

  } catch (error) {
    request.flash("errorMessage", "Sorry! Something went wrong."); // feedback flash message
    console.log(error + "Did not delete");
    response.redirect("/getdashboard");
  }
};