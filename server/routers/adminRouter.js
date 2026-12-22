"use strict";


//! This fixes the srv connection error when connecting to MongoDB Atlas from a local environment,
//! but it is not recommended to use this in production environments, as it may cause security issues,
//! it is better to configure the DNS settings properly in the production environment.
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const { identifier } = require("../middlewares/identification");

//! SCHEDULE
const scheduleController = require("../controllers/controllersall/schedulecontroller/scheduleController");
const scheduleControllerPost = require("../controllers/controllersall/schedulecontroller/scheduleControllerPost");
const scheduleControllerUpdate = require("../controllers/controllersall/schedulecontroller/scheduleControllerUpdate");
const scheduleControllerDelete = require("../controllers/controllersall/schedulecontroller/scheduleControllerDelete");

//! POSTER ONE
const posterOneController = require("../controllers/controllersall/posteronecontroller/posterOneController");
const posterOneControllerPost = require("../controllers/controllersall/posteronecontroller/posterOneControllerPost");
const posterOneControllerUpdate = require("../controllers/controllersall/posteronecontroller/posterOneControllerUpdate");

//! POSTER TWO
const posterTwoController = require("../controllers/controllersall/postertwocontroller/posterTwoController");
const posterTwoControllerPost = require("../controllers/controllersall/postertwocontroller/posterTwoControllerPost");
const posterTwoControllerUpdate = require("../controllers/controllersall/postertwocontroller/posterTwoControllerUpdate");

//! POSTS
const postController = require("../controllers/controllersall/postcontroller/postController");
const postControllerPost = require("../controllers/controllersall/postcontroller/postControllerPost");
const postControllerUpdate = require("../controllers/controllersall/postcontroller/postControllerUpdate");
const postControllerDelete = require("../controllers/controllersall/postcontroller/postControllerDelete");

//! VIDEOS
const videoController = require("../controllers/controllersall/videocontroller/videoController");
const videoControllerPost = require("../controllers/controllersall/videocontroller/videoControllerPost");
const videoControllerUpdate = require("../controllers/controllersall/videocontroller/videoControllerUpdate");
const videoControllerDelete = require("../controllers/controllersall/videocontroller/videoControllerDelete");

//! PLAYERS
const playerController = require("../controllers/controllersall/playercontroller/playerController");
const playerControllerPost = require("../controllers/controllersall/playercontroller/playerControllerPost");
const playerControllerUpdate = require("../controllers/controllersall/playercontroller/playerControllerUpdate");
const playerControllerDelete = require("../controllers/controllersall/playercontroller/playerControllerDelete");

//! STAFF
const staffController = require("../controllers/controllersall/staffcontroller/staffController");
const staffControllerPost = require("../controllers/controllersall/staffcontroller/staffControllerPost");
const staffControllerUpdate = require("../controllers/controllersall/staffcontroller/staffControllerUpdate");
const staffControllerDelete = require("../controllers/controllersall/staffcontroller/staffControllerDelete");

//! HISTORY
const historyController = require("../controllers/controllersall/historycontroller/historyController");
const historyControllerPost = require("../controllers/controllersall/historycontroller/historyControllerPost");
const historyControllerUpdate = require("../controllers/controllersall/historycontroller/historyControllerUpdate");


//** ADMIN
router.get("/admin", adminController.getAdmin); // register and login page
router.post("/postadminregistration", adminController.postAdminRegistration);
router.post("/postadminlogin", adminController.postAdminLogin); // login
router.get("/getdashboard", identifier, adminController.getDashboard); // admin panel (dashboard)
router.get("/getadminforgotpassword", adminController.getAdminForgotPassword); // forgot password page
router.patch("/patchsendforgotpasswordcode", adminController.patchSendForgotPasswordCode);
router.get("/getadminresetpassword", adminController.getAdminResetPassword); // reset password page
router.patch("/patchadminresetpassword", adminController.patchAdminResetPassword);
router.get("/getadminlogout", adminController.getAdminLogout); // logout

//** SCHEDULE
router.get("/getscheduleadmin", identifier, scheduleController.getScheduleAdmin); // get admin all game schedule view
router.get("/getschedule", identifier, scheduleController.getSchedule); // get game schedule page/form
router.post("/postschedule", identifier, scheduleControllerPost.postSchedule); // post/upload game schedule
router.get("/getscheduleupdate/:id", identifier, scheduleController.getScheduleUpdate); // get game schedule update page/form
router.post("/postscheduleupdate/:id", identifier, scheduleControllerUpdate.postScheduleUpdate); // put/update game schedule
router.delete("/deleteschedule/:id", identifier, scheduleControllerDelete.deleteSchedule); // delete game schedule

//** POSTER ONE
//router.get("/getposterone", identifier, posterOneController.getPosterOne);
//router.post("/postposterone", identifier, posterOneControllerPost.postPosterOne);
router.get("/getposteroneupdate/:id", identifier, posterOneController.getPosterOneUpdate);
router.post("/postposteroneupdate/:id", identifier, posterOneControllerUpdate.postPosterOneUpdate);

//** POSTER TWO
//router.get("/getpostertwo", identifier, posterTwoController.getPosterTwo);
//router.post("/postpostertwo", identifier, posterTwoControllerPost.postPosterTwo);
router.get("/getpostertwoupdate/:id", identifier, posterTwoController.getPosterTwoUpdate);
router.post("/postpostertwoupdate/:id", identifier, posterTwoControllerUpdate.postPosterTwoUpdate);

//** POSTS
router.get("/getpostsadmin", identifier, postController.getPostsAdmin); // get admin all posts view
router.get("/getpost", identifier, postController.getPost); // get post page/form
router.post("/postpost", identifier, postControllerPost.postPost); // post/upload post
router.get("/getpostupdate/:id", identifier, postController.getPostUpdate); // get post update page/form
router.post("/postpostupdate/:id", identifier, postControllerUpdate.postPostUpdate); // put/update post
router.delete("/deletepost/:id", identifier, postControllerDelete.deletePost); // delete post

//** VIDEOS
router.get("/getvideosadmin", identifier, videoController.getVideosAdmin); // get admin all videos view
router.get("/getvideo", identifier, videoController.getVideo); // get video page/form
router.post("/postvideo", identifier, videoControllerPost.postVideo); // post/upload video
router.get("/getvideoupdate/:id", identifier, videoController.getVideoUpdate); // get video update page/form
router.post("/postvideoupdate/:id", identifier, videoControllerUpdate.postVideoUpdate); // put/update video
router.delete("/deletevideo/:id", identifier, videoControllerDelete.deleteVideo); // delete video

//** PLAYERS
router.get("/getplayeradmin/:id", identifier, playerController.getPlayerAdmin); // get admin player view
router.get("/getplayer", identifier, playerController.getPlayer); // get player page/form
router.post("/postplayer", identifier, playerControllerPost.postPlayer); // post/upload player
router.get("/getplayerupdate/:id", identifier, playerController.getPlayerUpdate); // get player update page/form
router.post("/postplayerupdate/:id", identifier, playerControllerUpdate.postPlayerUpdate); // put/update player
router.delete("/deleteplayer/:id", identifier, playerControllerDelete.deletePlayer); // delete player

//** STAFF
router.get("/getstaffadmin", identifier, staffController.getStaffAdmin); // get admin all staff view
router.get("/getstaff", identifier, staffController.getStaff); // get staff page/form
router.post("/poststaff", identifier, staffControllerPost.postStaff); // post/upload staff
router.get("/getstaffupdate/:id", identifier, staffController.getStaffUpdate); // get staff update page/form
router.post("/poststaffupdate/:id", identifier, staffControllerUpdate.postStaffUpdate); // put/update staff
router.delete("/deletestaff/:id", identifier, staffControllerDelete.deleteStaff); // delete staff

//** HISTORY
router.get("/gethistoryadmin", identifier, historyController.getHistoryAdmin); // get admin history view
//router.get("/gethistory", identifier, historyController.getHistory); // get history page/form
//router.post("/posthistory", identifier, historyControllerPost.postHistory); // post/upload history
router.get("/gethistoryupdate/:id", identifier, historyController.getHistoryUpdate); // get history update page/form
router.post("/posthistoryupdate/:id", identifier, historyControllerUpdate.postHistoryUpdate); // put/update history

module.exports = router;