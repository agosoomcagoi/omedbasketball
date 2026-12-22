"use strict";


const Schedule = require("../../../models/Schedule");
// const { schedulePostSchema } = require("../../../middlewares/adminformsvalidator/schedule/validatorschedule");

exports.postSchedule = async (request, response) => { //** post/upload schedule
  // const {
  //   scheduleopponent,
  //   scheduledatetime,
  //   schedulearena,
  //   schedulehomeaway,
  //   schedulegametype,
  //   scheduletv,
  //   scheduleradio,
  //   scheduleopponentimage
  // } = request.body; // get inputs

  try {
    // const { error, value } = schedulePostSchema.validate( {
    //   scheduleopponent,
    //   scheduledatetime,
    //   schedulearena,
    //   schedulehomeaway,
    //   schedulegametype,
    //   scheduletv,
    //   scheduleradio,
    //   scheduleopponentimage
    // } ); // validate inputs

    // if (error) { // if there's an error with the validation ...
    //   request.flash( "errorMessage", "Sorry! Error with your inputs validation!"); // feedback flash message
    //   return response.redirect("/getschedule");
    // }

    let scheduleOpponentImageFile;
    let scheduleOpponentImageUploadPath;
    let newScheduleOpponentImageName;

    if (!request.files || Object.keys(request.files).length === 0) {
      console.log("File upload unsuccessful.");
    } else {
      scheduleOpponentImageFile = request.files.scheduleopponentimage;
      newScheduleOpponentImageName = Date.now() + scheduleOpponentImageFile.name;
      scheduleOpponentImageUploadPath = require("path").resolve("./") + "/public/images/uploads/schedule/" + newScheduleOpponentImageName;

      scheduleOpponentImageFile.mv(scheduleOpponentImageUploadPath, function (error) {
        if (error) {
          request.flash("errorMessage", "Sorry! Image path not found."); // feedback flash message
          return response.redirect("/getschedule");
        }
      } );
    }

    try {
      const newSchedule = new Schedule( {
        scheduleopponent: request.body.scheduleopponent,
        scheduledatetime: request.body.scheduledatetime,
        schedulearena: request.body.schedulearena,
        schedulehomeaway: request.body.schedulehomeaway,
        schedulegametype: request.body.schedulegametype,
        scheduletv: request.body.scheduletv,
        scheduleradio: request.body.scheduleradio,
        scheduleopponentimage: newScheduleOpponentImageName
      } );

      await Schedule.create(newSchedule);
      request.flash("successMessage", "Game Schedule published successfully!"); // feedback flash message
      response.redirect("/getschedule");
    } catch (error) {
      request.flash("errorMessage", "Sorry! Schedule not published. Please try again."); // feedback flash message
      response.redirect("/getschedule");
      console.log(error);
    }
  } catch (error) {
    request.flash("errorMessage", "Sorry! Something went wrong."); // feedback flash message
    console.log(error);
    response.redirect("/getdashboard");
  }
};