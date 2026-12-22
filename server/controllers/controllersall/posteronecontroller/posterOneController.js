"use strict";


const Posterone = require("../../../models/Posterone");
const adminLayout = "../views/layouts/admin";

exports.getPosterOne = async (request, response) => { //** get poster one upload page
  try {
    const locals = {
      title: "Omed Basketball Admin Poster One Upload Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Admin, Poster, One, Upload, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Admin Poster One Upload Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };

    // response.render("admin/getposterone", { locals, layout: adminLayout });
  } catch (error) {
    console.log(error);
  }
};

exports.getPosterOneUpdate = async (request, response) => { //** get poster one update page
  try {
    const locals = {
      title: "Omed Basketball Admin Poster One Update Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Admin, Poster, One, Update, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Admin Poster One Update Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };
    
    let posteroneId = request.params.id;
    const posterone = await Posterone.findById(posteroneId);

    response.render("admin/getposteroneupdate", { locals, posterone, layout: adminLayout } );
  } catch (error) {
    console.log(error);
  }
};