"use strict";


const Postertwo = require("../../../models/Postertwo");
const adminLayout = "../views/layouts/admin";

exports.getPosterTwo = async (request, response) => { //** get poster two upload page
  try {
    const locals = {
      title: "Omed Basketball Admin Poster Two Upload Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Admin, Poster, Two, Upload, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Admin Poster Two Upload Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };

    // response.render("admin/getpostertwo", { locals, layout: adminLayout });
  } catch (error) {
    console.log(error);
  }
};

exports.getPosterTwoUpdate = async (request, response) => { //** get poster two update page
  try {
    const locals = {
      title: "Omed Basketball Admin Poster Two Update Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Admin, Poster, Two, Update, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Admin Poster Two Update Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };
    
    let postertwoId = request.params.id;
    const postertwo = await Postertwo.findById(postertwoId);

    response.render("admin/getpostertwoupdate", { locals, postertwo, layout: adminLayout } );
  } catch (error) {
    console.log(error);
  }
};