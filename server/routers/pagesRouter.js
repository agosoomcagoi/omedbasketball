"use strict";


const express = require("express");
const router = express.Router();
const pagesController = require("../controllers/pagesController");

router.get("/", pagesController.getHome);
router.get("/schedule", pagesController.getSchedule);
router.get("/post/:slug", pagesController.getPost);
router.get("/media", pagesController.getMedia);
router.get("/team", pagesController.getTeam);
router.get("/history", pagesController.getHistory);
router.get("/teamhistory", pagesController.getTeamhistory);
router.get("/contact", pagesController.getContact);
router.post("/contact", pagesController.postContact);

module.exports = router;