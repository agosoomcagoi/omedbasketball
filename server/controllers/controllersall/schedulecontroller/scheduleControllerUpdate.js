"use strict";
 

const Schedule = require("../../../models/Schedule");
const fs = require("fs");

exports.postScheduleUpdate = async (request, response) => { //** put/update schedule information
  try {
    //** save and upload opponent team logo/image
    let scheduleId = request.params.id;
    let scheduleOpponentImageFile;
    let scheduleOpponentImageUploadPath;
    let newScheduleOpponentImageName;

    if(!request.files || Object.keys(request.files).length === 0){
      console.log("File upload unsuccessful.");
    } else {
      fs.unlinkSync("./public/images/uploads/schedule/" + request.body.scheduleopponentoldimage); // to remove the old image from the folder
      scheduleOpponentImageFile = request.files.scheduleopponentimage; // get new image
      newScheduleOpponentImageName = Date.now()+"_"+scheduleOpponentImageFile.name;
      scheduleOpponentImageUploadPath = require("path").resolve("./") + "/public/images/uploads/schedule/" + newScheduleOpponentImageName;

      scheduleOpponentImageFile.mv(scheduleOpponentImageUploadPath, function(error){
        if (error) {
          request.flash("errorMessage", "Sorry! Image path not found."); // feedback flash message
          return response.redirect(`/getscheduleupdate/${scheduleId}`);
        }
      } );
    }

    const updateSchedule = {
      scheduleopponent: request.body.scheduleopponent,
      scheduleopponentimage: newScheduleOpponentImageName,
      scheduledatetime: request.body.scheduledatetime,
      schedulearena: request.body.schedulearena,
      schedulehomeaway: request.body.schedulehomeaway,
      schedulegametype: request.body.schedulegametype,
      scheduletv: request.body.scheduletv,
      scheduleradio: request.body.scheduleradio,
      scheduleteamscores: request.body.scheduleteamscores,
      scheduleopponentscores: request.body.scheduleopponentscores
    };

    await Schedule.findByIdAndUpdate(scheduleId, updateSchedule);
    request.flash("successMessage", "Game schedule updated successfully!"); // feedback flash message
    
    response.redirect( `/getscheduleupdate/${scheduleId}`);
  } catch (error) {
    request.flash("errorMessage", "Sorry! Something went wrong."); // feedback flash message
    console.log(error);
    response.redirect("/getdashboard");
  }
};