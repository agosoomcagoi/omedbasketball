"use strict";


const Schedule = require("../models/Schedule");
const Posterone = require("../models/Posterone");
const Postertwo = require("../models/Postertwo");
const Post = require("../models/Post");
const Video = require("../models/Video");
const History = require("../models/History");
const Staff = require("../models/Staff");
const Player = require("../models/Player");
const transport = require("../middlewares/sendMail");

exports.getHome = async (request, response) => { //! homepage
  try {
    const locals = {
      title: "Omed Basketball Official Website Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Official, Website, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Official Website Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };

    const posterOne = await Posterone.find();
    const posterTwo = await Postertwo.find();
    
    let perPage = 6; // set data to be displayed on homepage to 5

    const videos = await Video.aggregate( [ {$sort: { createdAt: -1 } } ] ).limit(perPage).exec(); // newest videos at the top and only 5 to be displayed
    const posts = await Post.aggregate( [ {$sort: { createdAt: -1 } } ] ).limit(perPage).exec();
    const schedules = await Schedule.find().limit(perPage).exec();

    response.render("index", { locals, schedules, posterOne, posterTwo, posts, videos } );
  } catch (error) {
    console.log(error);
  }
};

exports.getSchedule = async (request, response) => { //! schedule
  try {
    const locals = {
      title: "Omed Basketball Team Schedule Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Schedule, Information, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Team Schedule Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };

    const schedules = await Schedule.find();

    response.render("schedule", { locals, schedules } );
  } catch (error) {
    console.log(error);
  }
};

exports.getPost = async (request, response) => { //! single news/story post
  try {

    const slug = request.params.slug; // get the slug from the parameter

    const post = await Post.findOne({ slug });

    const locals = {
      title: post.postheading,
      keywords: "Omed, Basketball, Posts, News, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Posts and News Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };
    
    response.render("post", { locals, post } );
  } catch (error) {
    console.log(error);
  }
};

// exports.getPlayer = async (request, response) => { //! single player
//   try {
//     let playerId = request.params.id;
//     const player = await Player.findById( { _id: playerId } );
    
//     const locals = {
//       title: player.playername,
//       keywords: "Omed, Basketball, Player, Developed, AGO, SOO, McAGO",
//       description: "Omed Basketball Player Information Developed By AGO SOO McAGO",
//       author: "AGO SOO McAGO"
//     };
    
//     response.render("player", { locals, player } );
//   } catch (error) {
//     console.log(error);
//   }
// };

exports.getTeam = async (request, response) => { //! players and staff
  try {
    const locals = {
      title: "Omed Basketball Team Roster and Staff Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Team, Roster, Staff, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Team Roster and Staff Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };

    const players = await Player.find();
    const staffs = await Staff.find();

    response.render("team", { locals, players, staffs } );
  } catch (error) {
    console.log(error);
  }
};

exports.getMedia = async (request, response) => { //! media
  try {
    const locals = {
      title: "Omed Basketball Media, Videos and Photos Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Media, Videos, Photos, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Media, Videos and Photos Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };

    const videos = await Video.aggregate( [ {$sort: { createdAt: -1 } } ] ).exec(); // newest video at the top
    const posts = await Post.aggregate( [ {$sort: { createdAt: -1 } } ] ).exec(); // newest post at the top

    response.render("media", { locals, videos, posts } );
  } catch (error) {
    console.log(error);
  }
};

//! Franchise History And Championships
exports.getHistory = async (request, response) => {
  try {
    const locals = {
      title: "Omed Basketball Franchise History Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Franchise, History, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Franchise History Information Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };

    const histories = await History.find();

    response.render("history", { locals, histories } );
  } catch (error) {
    console.log(error);
  }
};

//! Franchise History
exports.getTeamhistory = async (request, response) => {
  try {
    const locals = {
      title: "Omed Basketball Franchise History Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Franchise, History, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Franchise History Information Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };

    const histories = await History.find();

    response.render("teamhistory", { locals, histories } );
  } catch (error) {
    console.log(error);
  }
};

//! CONTACT
exports.getContact = async (request, response) => {
  try {
    const locals = {
      title: "Omed Basketball Connect With Us Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Connect, Contact, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Connect and Contact Information Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };
    
    response.render("contact", { locals } );
  } catch (error) {
    console.log(error);
  }
};

//! Contact email send
exports.postContact = (request, response) => {
  const { fullname, emailaddress, usermessage } = request.body; // get contact form data

  try {
    if ( !fullname || !emailaddress || !usermessage ) { // validate the data
      return response.render("contact"); // re-render page if error
    }
    
    const sendHtml = `
      <div style="padding: 0.5rem; font-size: 1.2rem; font-family: 'Times New Roman';">
        <p> <strong style="color: red; font-size: 1.5rem;"> Name: </strong> ${fullname} </p>
        <p> <strong style="color: red; font-size: 1.5rem;"> Email: </strong> ${emailaddress} </p>
        <p> <strong style="color: red; font-size: 1.5rem;"> Message: </strong> ${usermessage} </p>
      </div>
    `;
    
    const mailOptions = {// email options
        from: emailaddress,
        to: process.env.NODE_CODE_SENDING_EMAIL_ADDRESS,
        subject: "Message From Omed Basketball Website Connect",
        html: sendHtml
    };

    transport.sendMail(mailOptions, (error, info) => {
      if (error) {
        response.status(500).send("Internal Server Error");
      } else {
        console.log("Email sent: " + info.response);
        request.flash("successMessage", "Your message is sent successfully!"); // feedback flash message
        response.redirect("/contact");
      }
    } );
  
  } catch (error) {
    request.flash("errorMessage", "Sorry! Something went wrong."); // feedback flash message
    response.redirect("/contact");
    console.log(error);
  }
};