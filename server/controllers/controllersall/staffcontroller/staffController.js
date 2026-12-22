"use strict";


const Staff = require("../../../models/Staff");
const adminLayout = "../views/layouts/admin";

exports.getStaffAdmin = async (request, response) => { //** staff admin view
  try {
    const locals = {
      title: "Omed Basketball Admin Staff Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Admin, Staff, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Admin Staff Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };
    
    const staffs = await Staff.find();

    response.render("admin/getstaffadmin", { locals, staffs, layout: adminLayout } );
  } catch (error) {
    console.log(error);
  }
};

exports.getStaff = async (request, response) => { //** staff upload page
  try {
    const locals = {
      title: "Omed Basketball Admin Staff Upload Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Admin, Staff, Upload, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Admin Staff Upload Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };

    response.render("admin/getstaff", { locals, layout: adminLayout });
  } catch (error) {
    console.log(error);
  }
};

exports.getStaffUpdate = async (request, response) => { //** staff update page
  try {
    const locals = {
      title: "Omed Basketball Admin Staff Update Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Admin, Staff, Update, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Admin Staff Update Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };

    const staff = await Staff.findOne( { _id: request.params.id } );

    response.render("admin/getstaffupdate", { locals, staff, layout: adminLayout } );
  } catch (error) {
    console.log(error);
  }
};