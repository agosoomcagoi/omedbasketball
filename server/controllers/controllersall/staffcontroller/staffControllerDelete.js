"use strict";


const Staff = require("../../../models/Staff");
const fs = require("fs");

exports.deleteStaff = async (request, response) => { //! delete staff
  try {
    const staffId = request.params.id;
    
    const deletingStaff = await Staff.findOneAndDelete( {_id: staffId} ); // find the photo from the database

    const { staffimage } = deletingStaff;
    
    if (staffimage) {
      const staffImagePath = require("path").resolve("./") + "/public/images/uploads/staff/" + staffimage;
      fs.unlinkSync(staffImagePath);
    } else {
      request.flash("errorMessage", "Sorry! Image path not found."); // feedback flash message
      return response.redirect("/getstaffadmin");
    }

    request.flash("successMessage", "Staff deleted successfully!"); // feedback flash message
    response.redirect("/getstaffadmin");
  } catch (error) {
    request.flash("errorMessage", "Sorry! Something went wrong."); // feedback flash message
    console.log(error + "Did not delete");
    response.redirect("/getdashboard");
  }
};