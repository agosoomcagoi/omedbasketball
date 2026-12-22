"use strict";


const Player = require("../../../models/Player");
  
exports.postPlayer = async (request, response) => { //** post/upload player
  try {
    
    let playerImageFile;
    let playerImageUploadPath;
    let newPlayerImageName;

    if (!request.files || Object.keys(request.files).length === 0) {
      console.log("File upload unsuccessful.");
    } else {
      playerImageFile = request.files.playerimage;
      newPlayerImageName = Date.now() + playerImageFile.name;
      playerImageUploadPath = require("path").resolve("./") + "/public/images/uploads/players/" + newPlayerImageName;

      playerImageFile.mv(playerImageUploadPath, function (error) {
        if (error) {
          request.flash("errorMessage", "Sorry! Image path not found."); // feedback flash message
          return response.redirect("/getplayer");
        }
      } );
    }

    try {
      const newPlayer = new Player( {
        playername: request.body.playername,
        playerdateofbirth: request.body.playerdateofbirth,
        playerphonenumber: request.body.playerphonenumber,
        playeremail: request.body.playeremail,
        playerfeet: request.body.playerfeet,
        playerinches: request.body.playerinches,
        playerweight: request.body.playerweight,
        playerposition: request.body.playerposition,
        playernumber: request.body.playernumber,
        playerjerseysize: request.body.playerjerseysize,
        playertracksuitsize: request.body.playertracksuitsize,
        playershoesize: request.body.playershoesize,
        playerwingspan: request.body.playerwingspan,
        playerstandingreach: request.body.playerstandingreach,
        playerexperience: request.body.playerexperience,
        playerdatesigned: request.body.playerdatesigned,
        playerimage: newPlayerImageName
      } );

      await Player.create(newPlayer);
      request.flash("successMessage", "Player added successfully!"); // feedback flash message
      response.redirect("/getplayer");
    } catch (error) {
      request.flash("errorMessage", "Sorry! Player not added. Please try again."); // feedback flash message
      response.redirect("/getplayer");
      console.log(error);
    }
  } catch (error) {
    request.flash("errorMessage", "Sorry! Something went wrong."); // feedback flash message
    console.log(error);
    response.redirect("/getdashboard");
  }
};