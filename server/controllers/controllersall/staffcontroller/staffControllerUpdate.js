"use strict";


const Staff = require("../../../models/Staff");
const fs = require("fs");

exports.postStaffUpdate = async (request, response) => { //** put/update staff
  try {
    let staffId = request.params.id;
    let staffImageFile;
    let staffImageUploadPath;
    let newStaffImageName;

    if(!request.files || Object.keys(request.files).length === 0){
      console.log("File upload unsuccessful.");
    } else {
      fs.unlinkSync("./public/images/uploads/staff/" + request.body.staffoldimage); // to remove the old image from the folder
      staffImageFile = request.files.staffimage;
      newStaffImageName = Date.now()+"_"+staffImageFile.name;
      staffImageUploadPath = require("path").resolve("./") + "/public/images/uploads/staff/" + newStaffImageName;

      staffImageFile.mv(staffImageUploadPath, function(error) {
        if (error) {
          request.flash("errorMessage", "Sorry! Image path not found."); // feedback flash message
          return response.redirect( `/getstaffupdate/${staffId}`);
        }
      } );
    }

    const updateStaff = {
      staffname: request.body.staffname,
      staffrole: request.body.staffrole,
      staffimage: newStaffImageName
    };

    await Staff.findByIdAndUpdate(staffId, updateStaff);

    request.flash("successMessage", "Staff updated successfully!"); // feedback flash message
    response.redirect( `/getstaffupdate/${staffId}`);
  } catch (error) {
    request.flash("errorMessage", "Sorry! Something went wrong."); // feedback flash message
    console.log(error);
    response.redirect("/getdashboard");
  }
};