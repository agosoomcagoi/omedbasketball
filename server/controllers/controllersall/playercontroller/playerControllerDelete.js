"use strict";


const Player = require("../../../models/Player");
const fs = require("fs");

exports.deletePlayer = async (request, response) => { //! delete player
  try {
    const playerId = request.params.id;

    const deletingPlayer = await Player.findOneAndDelete( {_id: playerId} ); // search player

    const { playerimage } = deletingPlayer;

    if (playerimage) {
      const playerImagePath = require("path").resolve("./") + "/public/images/uploads/players/" + playerimage;
      fs.unlinkSync(playerImagePath);
    } else {
      request.flash("errorMessage", "Sorry! Image path not found."); // feedback flash message
      return response.redirect("/getdashboard");
    }

    request.flash("successMessage", "Player deleted successfully!"); // feedback flash message
    response.redirect("/getdashboard");
  } catch (error) {
    request.flash("errorMessage", "Sorry! Something went wrong."); // feedback flash message
    console.log(error + "Did not delete");
    response.redirect("/getdashboard");
  }
};