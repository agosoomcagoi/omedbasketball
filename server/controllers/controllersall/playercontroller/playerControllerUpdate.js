"use strict";


const Player = require("../../../models/Player");
const fs = require("fs");

exports.postPlayerUpdate = async (request, response) => { //** put/update player
  try {
    let playerId = request.params.id;
    let playerImageFile;
    let playerImageUploadPath;
    let newPlayerImageName;

    if(!request.files || Object.keys(request.files).length === 0){
      console.log("File upload unsuccessful.");
    } else {
      fs.unlinkSync("./public/images/uploads/players/" + request.body.playeroldimage); // to remove the old image from the folder
      playerImageFile = request.files.playerimage;
      newPlayerImageName = Date.now()+"_"+playerImageFile.name;
      playerImageUploadPath = require("path").resolve("./") + "/public/images/uploads/players/" + newPlayerImageName;

      playerImageFile.mv(playerImageUploadPath, function(error) {
        if (error) {
          request.flash("errorMessage", "Sorry! Image path not found."); // feedback flash message
          return response.redirect(`/getplayerupdate/${playerId}`);
        }
      } );
    }

    const updatePlayer = {
      playername: request.body.playername,
      playerdateofbirth: request.body.playerdateofbirth,
      playerphonenumber: request.body.playerphonenumber,
      playeremail: request.body.playeremail,
      playershoesize: request.body.playershoesize,
      playerfeet: request.body.playerfeet,
      playerinches: request.body.playerinches,
      playerweight: request.body.playerweight,
      playerstandingreach: request.body.playerstandingreach,
      playerwingspan: request.body.playerwingspan,
      playerposition: request.body.playerposition,
      playernumber: request.body.playernumber,
      playerexperience: request.body.playerexperience,
      playerdatesigned: request.body.playerdatesigned,
      playerjerseysize: request.body.playerjerseysize,
      playertracksuitsize: request.body.playertracksuitsize,
      playerimage: newPlayerImageName
    };

    await Player.findByIdAndUpdate(playerId, updatePlayer);
    request.flash("successMessage", "Player updated successfully!"); // feedback flash message
    response.redirect(`/getplayerupdate/${playerId}`);
  } catch (error) {
    request.flash("errorMessage", "Sorry! Something went wrong."); // feedback flash message
    console.log(error);
    response.redirect("/getdashboard");
  }
};