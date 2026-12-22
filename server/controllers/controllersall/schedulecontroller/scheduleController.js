"use strict";
 

const Schedule = require("../../../models/Schedule");
const adminLayout = "../views/layouts/admin";

exports.getScheduleAdmin = async (request, response) => { //** schedule view (ADMIN MODE)
  try {
    const locals = {
      title: "Omed Basketball Admin Team Schedule Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Admin, Team, Schedule, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Admin Team Schedule Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };

    const scheduleAdmin = await Schedule.aggregate( [ {$sort: { createdAt: -1 } } ] ).exec(); // newest schedule at the top

    response.render("admin/getscheduleadmin", { locals, scheduleAdmin, layout: adminLayout } );
  } catch (error) {
    console.log(error);
  }
};

exports.getSchedule = async (request, response) => { //** get schedule upload page
  try {
    const locals = {
      title: "Omed Basketball Admin Team Schedule Upload Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Admin, Team, Schedule, Upload, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Admin Team Schedule Upload Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };

    response.render("admin/getschedule", { locals, layout: adminLayout } );
  } catch (error) {
    console.log(error);
  }
};

exports.getScheduleUpdate = async (request, response) => { //** get schedule update page
  try {
    const locals = {
      title: "Omed Basketball Admin Team Schedule Update Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Admin, Team, Schedule, Update, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Admin Team Schedule Update Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };

    let scheduleId = request.params.id;
    const schedule = await Schedule.findById(scheduleId);

    response.render("admin/getscheduleupdate", { locals, schedule, layout: adminLayout } );
  } catch (error) {
    console.log(error);
  }
};