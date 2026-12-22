"use strict";
 

const Schedule = require("../../../models/Schedule");
const fs = require("fs");

exports.deleteSchedule = async (request, response) => { //! delete schedule
  try {
    const scheduleId = request.params.id;
    
    const deletingSchedule = await Schedule.findOneAndDelete( {_id: scheduleId} ); // find the image from the database

    const { scheduleopponentimage } = deletingSchedule;
    
    if (scheduleopponentimage) {
      const scheduleOpponentImagePath = require("path").resolve("./") + "/public/images/uploads/schedule/" + scheduleopponentimage;
      fs.unlinkSync(scheduleOpponentImagePath);
    } else {
      request.flash("errorMessage", "Sorry! Image path not found."); // feedback flash message
      return response.redirect("/getscheduleadmin");
    }

    request.flash("successMessage", "Schedule deleted successfully!"); // feedback flash message
    response.redirect("/getscheduleadmin");
  } catch (error) {
    request.flash("errorMessage", "Sorry! Something went wrong."); // feedback flash message
    console.log(error + "Did not delete");
    response.redirect("/getdashboard");
  }
};