"use strict";


const Staff = require("../../../models/Staff");

exports.postStaff = async (request, response) => { //** post/upload staff
  try {
    let staffImageFile;
    let staffImageUploadPath;
    let newStaffImageName;

    if (!request.files || Object.keys(request.files).length === 0) {
      console.log("File upload unsuccessful.");
    } else {
      staffImageFile = request.files.staffimage;
      newStaffImageName = Date.now() + staffImageFile.name;
      staffImageUploadPath = require("path").resolve("./") + "/public/images/uploads/staff/" + newStaffImageName;

      staffImageFile.mv(staffImageUploadPath, function (error) {
        if (error) {
          request.flash("errorMessage", "Sorry! Image path not found."); // feedback flash message
          return response.redirect("/getstaff");
        }
      } );
    }

    try {
      const newStaff = new Staff( {
        staffname: request.body.staffname,
        staffrole: request.body.staffrole,
        staffimage: newStaffImageName
      } );

      await Staff.create(newStaff);
      request.flash("successMessage", "Staff added successfully!"); // feedback flash message
      response.redirect("/getstaff");
    } catch (error) {
      request.flash("errorMessage", "Sorry! Staff not added. Please try again."); // feedback flash message
		  response.redirect("/getstaff");
      console.log(error);
    }
  } catch (error) {
    request.flash("errorMessage", "Sorry! Something went wrong."); // feedback flash message
		console.log(error);
		response.redirect("/getdashboard");
  }
};