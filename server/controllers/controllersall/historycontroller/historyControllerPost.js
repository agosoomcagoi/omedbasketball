"use strict";


const History = require("../../../models/History");

exports.postHistory = async (request, response) => { //** post franchise history
  try {
    let historyImageFile;
    let historyImageUploadPath;
    let newHistoryImageName;

    if (!request.files || Object.keys(request.files).length === 0) {
      console.log("File upload unsuccessful.");
    } else {
      historyImageFile = request.files.historyimage;
      newHistoryImageName = Date.now() + historyImageFile.name;
      historyImageUploadPath = require("path").resolve("./") + "/public/images/uploads/history/" + newHistoryImageName;
      
      historyImageFile.mv(historyImageUploadPath, function(error) {
        if (error) {
          request.flash("errorMessage", "Sorry! Image path not found."); // feedback flash message
          return response.redirect("/gethistory");
        }
      } );
    }

    try {
      const newHistory = new History( {
        historytextone: request.body.historytextone,
        historytexttwo: request.body.historytexttwo,
        historytextthree: request.body.historytextthree,
        historytextfour: request.body.historytextfour,
        historyownername: request.body.historyownername,
        historyimage: newHistoryImageName
      } );
      
      await History.create(newHistory);
      request.flash("successMessage", "Franchise history published successfully!"); // feedback flash message
      response.redirect("/gethistory");
    } catch (error) {
      request.flash( "errorMessage", "Sorry! Franchise history not published. Please try again."); // feedback flash message
      response.redirect("/gethistory");
      console.log(error);
    }
  } catch (error) {
    request.flash("errorMessage", "Sorry! Something went wrong."); // feedback flash message
    console.log(error);
    response.redirect("/getdashboard");
  }
};