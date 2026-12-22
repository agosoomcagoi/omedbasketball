"use strict";


const Admin = require("../models/Admin");
const Player = require("../models/Player");
const Posterone = require("../models/Posterone");
const Postertwo = require("../models/Postertwo");
const jwt = require("jsonwebtoken");
const { signupSchema, signinSchema, acceptFPCodeSchema } = require("../middlewares/validator");
const { doHash, doHashValidation, hmacProcess } = require("../utils/hashing");
const transport = require("../middlewares/sendMail");

const adminLayout = "../views/layouts/admin";

//! admin registration and login page
exports.getAdmin = async (request, response) => {
  try {
    const locals = {
      title: "Omed Basketball Admin Login Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Official, Admin, Login, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Admin Login Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };

    response.render("admin/admin", { locals, layout: adminLayout });
  } catch (error) {
    console.log(error);
  }
};

//! admin registration
exports.postAdminRegistration = async (request, response) => {
  const { adminname, adminpassword } = request.body; // get user's email and password

  try {
    const { error, value } = signupSchema.validate( { adminname, adminpassword } ); // validate the email and password that the Admin has provided

    if (error) { // if there's an error with the validation ...
      request.flash( "errorMessage", "Sorry! Error with your credentials validation!"); // feedback flash message
      return response.redirect("/admin");
    }

    const existingAdmin = await Admin.findOne({ adminname }); // find/check if there's an already existing Admin with the email provided

    if (existingAdmin) { // if there's an already existing Admin with the email ...
      request.flash("errorMessage", "Sorry! Admin already exists!"); // feedback flash message
      return response.redirect("/admin");
    }

    //** after all the checks above are complete ...
    const hashedPassword = await doHash(adminpassword, 10); // the password must be hashed

    const newAdmin = new Admin( { adminname, adminpassword: hashedPassword } ); // then, new Admin created

    const admin = await newAdmin.save(); // then, save the Admin in the database
    admin.adminpassword = undefined; // in order not to send the hashed password to the admin
    request.flash( "successMessage", "Your account has been created successfully, please proceed to login." ); // feedback flash message
    response.redirect("/admin");
  } catch (error) {
    console.log(error);
  }
};

//! admin login
exports.postAdminLogin = async (request, response) => {
  const { adminname, adminpassword } = request.body; // get admin inputs

  try {
    const { error, value } = signinSchema.validate( { adminname, adminpassword } ); // validate admin inputs

    if (error) { // if error ....
      request.flash("errorMessage", "Sorry! Wrong login credentials!"); // feedback flash message
      return response.redirect("/admin");
    }

    //** if there is no error ...
    const existingAdmin = await Admin.findOne({ adminname }).select( "+adminpassword" ); // query the database for the admin and match it with their correct password

    if (!existingAdmin) { // if the Admin doesn't exist ...
      request.flash("errorMessage", "Sorry! Wrong login credentials!"); // feedback flash message
      return response.redirect("/admin");
    }

    //** if admin exists ...
    const admin = await doHashValidation( adminpassword, existingAdmin.adminpassword ); // compare password entered by the admin with existing user password in the database

    if (!admin) { // if the password doesn't match ...
      request.flash("errorMessage", "Sorry! Wrong login credentials!"); // feedback flash message
      return response.redirect("/admin");
    }

    //** if user password matches with the one in the database, then, create a token for the admin
    const token = jwt.sign(
      { adminId: existingAdmin._id, adminname: existingAdmin.adminname }, // the token will contain these property values
      process.env.JWT_TOKEN_SECRET,
      { expiresIn: "10h" } // time for token to expire
    );

    response.cookie("Authorization", "Bearer " + token, { // cookie name is "Authorization" and the value is "Bearer "
      expires: new Date(Date.now() + 10 * 3600000), // time for cookie to expire
      httpOnly: process.env.NODE_ENV === "production",
      secure: process.env.NODE_ENV === "production",
    } );
    response.redirect("/getdashboard"); // display dashboard on successful admin log in
  } catch (error) {
    console.log(error);
  }
};

//! admin forgot password page
exports.getAdminForgotPassword = async (request, response) => {
  try {
    const locals = {
      title: "Omed Basketball Admin Forgot Password Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Official, Admin, Forgot, Password, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Admin Forgot Password Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };

    response.render("admin/getadminforgotpassword", { locals, layout: adminLayout } );
  } catch (error) {
    console.log(error);
  }
};

//! send admin forgot password code
exports.patchSendForgotPasswordCode = async (request, response) => {
  const { adminname } = request.body; // get adminname provided by admin

  try {
    const existingAdmin = await Admin.findOne({ adminname }); // check if Admin exist in the database

    if (!existingAdmin) { // if Admin doesn't exit ...
      request.flash("errorMessage", "Sorry! Wrong Credentials!"); // feedback flash message
      return response.redirect("admin/getadminforgotpassword", { layout: adminLayout });
    }

    //** if admin exists ...
    const codeValue = Math.floor(Math.random() * 1000000).toString(); // then, generate code

    let info = await transport.sendMail( { // send email to Admin, containing the forgot password code
      from: process.env.NODE_CODE_SENDING_EMAIL_ADDRESS,
      to: existingAdmin.adminname,
      subject: "Omed Basketball Admin Forgot Password Code",
      html: "<h1>" + codeValue + "</h1>",
    } );

    if (info.accepted[0] === existingAdmin.adminname) { // if code is sent successfully ...
      const hashedCodeValue = hmacProcess( // then, hash the code
        codeValue,
        process.env.HMAC_VERIFICATION_CODE_SECRET,
      );

      existingAdmin.forgotPasswordCode = hashedCodeValue; // and save it in the database
      existingAdmin.forgotPasswordCodeValidation = Date.now(); // get/save the time of forgot password code
      await existingAdmin.save(); // save the Admin, with the updated changes

      request.flash("successMessage", "Code sent successfully!"); // feedback flash message
      return response.status(200).render("admin/getadminresetpassword", { layout: adminLayout }); // render reset page
    }

    request.flash("errorMessage", "Sorry! Code send failed! Please try again."); // feedback flash message
    response.redirect("admin/getadminforgotpassword", { layout: adminLayout });
  } catch (error) {
    request.flash("errorMessage", "Sorry! Something went wrong."); // feedback flash message
    response.redirect("admin/getadminforgotpassword", { layout: adminLayout });
    console.log(error);
  }
};

//! admin reset password page
exports.getAdminResetPassword = async (request, response) => {
  try {
    const locals = {
      title: "Omed Basketball Admin Password Reset Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Official, Password, Reset, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Admin Password Reset Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };

    response.render("admin/getadminresetpassword", { locals, layout: adminLayout } );
  } catch (error) {
    console.log(error);
  }
};

//! verify admin forgot password code and change password
exports.patchAdminResetPassword = async (request, response) => {
  // get the Adminname, the forgot password code provided by the Admin and the Admin's new password
  const { adminname, admincode, adminnewpassword, adminnewpasswordconfirm } = request.body;

  try {
    if (adminnewpassword !== adminnewpasswordconfirm) { // if passwords do not match ....
      request.flash("errorMessage", "Passwords do not match!"); // feedback flash message
      return response.redirect("admin/getadminresetpassword", { layout: adminLayout } );
    }

    const { error, value } = acceptFPCodeSchema.validate( { adminname, admincode, adminnewpassword } ); // validate the Admin's inputs

    if (error) { // if error ....
      request.flash("errorMessage", "Sorry! Password failed validation!"); // display error message
      return response.redirect("admin/adminresetpassword", { layout: adminLayout });
    }

    //** if there's no error ...
    const codeValue = admincode.toString(); // convert the provided code to a string value and store/hold

    // fetch Admin from database with those fields included
    const existingAdmin = await Admin.findOne({ adminname }).select( "+forgotPasswordCode +forgotPasswordCodeValidation" );

    if (!existingAdmin) { // if Admin doesn't exist ...
      request.flash("errorMessage", "Sorry! Wrong Credentials!"); // feedback flash message
      return response.redirect("/admin");
    }

    if ( !existingAdmin.forgotPasswordCode || !existingAdmin.forgotPasswordCodeValidation ) { // if these do not exist ...
      request.flash( "errorMessage", "Sorry! Error with the code, please try again." ); // feedback flash message
      return response.redirect("/admin");
    }

    if ( Date.now() - existingAdmin.forgotPasswordCodeValidation > 5 * 60 * 1000 ) { // if the code is sent for more than 5mins without the user validating ...
      request.flash("errorMessage", "Sorry! Code expired! Please try again."); // feedback flash message
      return response.redirect("/admin");
    }

    const hashedCodeValue = hmacProcess( codeValue, process.env.HMAC_VERIFICATION_CODE_SECRET ); // hash the code provided by the user

    if (hashedCodeValue === existingAdmin.forgotPasswordCode) { // if user provided hashed code value is the same with forgot password code in the database ...
      const hashedPassword = await doHash(adminnewpassword, 10); // then, hash the user's new password
      existingAdmin.adminpassword = hashedPassword; // and set it as admin's password
      existingAdmin.forgotPasswordCode = undefined; // set to undefined
      existingAdmin.forgotPasswordCodeValidation = undefined; // undefined
      await existingAdmin.save(); // save the admin, with the new updates into the database

      request.flash("successMessage", "Password reset successfull!"); // feedback flash message
      response.redirect("/admin");
    }

    return response.status(400).json({ success: false, message: "Sorry! Unexpected Error Occured!!" } );
  } catch (error) {
    console.log(error);
  }
};

//! dashboard page
exports.getDashboard = async (request, response) => {
  try {
    const locals = {
      title: "Omed Basketball Admin Dashboard Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Admin, Dashboard, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Admin Dashboard Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };

    const players = await Player.find();
    const posterOne = await Posterone.find();
    const posterTwo = await Postertwo.find();

    response.render("admin/getdashboard", { locals, players, posterOne, posterTwo, layout: adminLayout } );
  } catch (error) {
    console.log(error);
  }
};

//! admin logout
exports.getAdminLogout = async (request, response) => {
  response.clearCookie("Authorization");
  response.redirect("admin");
};