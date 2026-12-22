"use strict";


const Video = require("../../../models/Video");
const adminLayout = "../views/layouts/admin";

exports.getVideosAdmin = async (request, response) => { //** videos (admin view)
  try {
    const locals = {
      title: "Omed Basketball Admin Video Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Admin, Video, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Admin Video Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };
    
    const videos = await Video.aggregate( [ {$sort: { createdAt: -1 } } ] ).exec(); // newest video at the top

    response.render("admin/getvideosadmin", { locals, videos, layout: adminLayout } );
  } catch (error) {
    console.log(error);
  }
};

exports.getVideo = async (request, response) => { //** video upload page
  try {
    const locals = {
      title: "Omed Basketball Admin Video Upload Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Admin, Video, Upload, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Admin Video Upload Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };

    response.render("admin/getvideo", { locals, layout: adminLayout });
  } catch (error) {
    console.log(error);
  }
};

exports.getVideoUpdate = async (request, response) => { //** video update page
  try {
    const locals = {
      title: "Omed Basketball Admin Video Update Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Admin, Video, Update, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Admin Video Update Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };

    const video = await Video.findOne( { _id: request.params.id } );

    response.render("admin/getvideoupdate", { locals, video, layout: adminLayout } );
  } catch (error) {
    console.log(error);
  }
};