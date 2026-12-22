"use strict";


const Video = require("../../../models/Video");
const fs = require("fs");

exports.postVideoUpdate = async (request, response) => { //** put/update video
  try {
    let videoId = request.params.id;
    let videoFile;
    let videoUploadPath;
    let newVideoName;

    if(!request.files || Object.keys(request.files).length === 0){
      console.log("File upload unsuccessful.");
    } else {
      fs.unlinkSync("./public/videos/uploads/" + request.body.oldvideo); // to remove the old video from the folder
      videoFile = request.files.video;
      newVideoName = Date.now()+"_"+videoFile.name;
      videoUploadPath = require("path").resolve("./") + "/public/videos/uploads/" + newVideoName;

      videoFile.mv(videoUploadPath, function(error) {
        if (error) {
          request.flash("errorMessage", "Sorry! Video path not found."); // feedback flash message
          return response.redirect(`/getpostupdate/${videoId}`);
        }
      } );
    }

    const updateVideo = {
      videotitle: request.body.videotitle,
      video: newVideoName
    };

    await Video.findByIdAndUpdate(videoId, updateVideo);
    request.flash("successMessage", "Video updated successfully!"); // feedback flash message
    
    response.redirect(`/getvideoupdate/${videoId}`);
  } catch (error) {
    request.flash("errorMessage", "Sorry! Something went wrong."); // feedback flash message
    console.log(error);
    response.redirect("/getdashboard");
  }
};