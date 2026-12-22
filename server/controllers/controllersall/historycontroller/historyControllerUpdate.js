"use strict";


const History = require("../../../models/History");
const fs = require("fs");

exports.postHistoryUpdate = async (request, response) => { //** put/update franchise history
  try {
    let historyId = request.params.id;
    let historyImageFile;
    let historyImageUploadPath;
    let newHistoryImageName;

    if(!request.files || Object.keys(request.files).length === 0){
      console.log("File upload unsuccessful.");
    } else {
      fs.unlinkSync("./public/images/uploads/history/" + request.body.historyoldimage); // to remove the old image from the folder
      historyImageFile = request.files.historyimage;
      newHistoryImageName = Date.now()+"_"+historyImageFile.name;
      historyImageUploadPath = require("path").resolve("./") + "/public/images/uploads/history/" + newHistoryImageName;

      historyImageFile.mv(historyImageUploadPath, function(error){
        if (error) {
          request.flash("errorMessage", "Sorry! Image path not found."); // feedback flash message
          return response.redirect( `/gethistoryupdate/${historyId}`);
        }
      } );
    }

    const updateHistory = {
      historytextone: request.body.historytextone,
      historytexttwo: request.body.historytexttwo,
      historytextthree: request.body.historytextthree,
      historytextfour: request.body.historytextfour,
      historyownername: request.body.historyownername,
      historyimage: newHistoryImageName
    };

    await History.findByIdAndUpdate(historyId, updateHistory);
    request.flash("successMessage", "Franchise history updated successfully!"); // feedback flash message
    
    response.redirect( `/gethistoryupdate/${historyId}`);
  } catch (error) {
    request.flash("errorMessage", "Sorry! Something went wrong."); // feedback flash message
    console.log(error);
    response.redirect("/getdashboard");
  }
};