"use strict";


const Player = require("../../../models/Player");
const adminLayout = "../views/layouts/admin";

exports.getPlayerAdmin = async (request, response) => { //** player admin view page
  try {
    let playerId = request.params.id;
    const player = await Player.findById( { _id: playerId } );

    const locals = {
      title: player.playername,
      keywords: "Omed, Basketball, Admin, Player, View, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Admin Player View Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };

    response.render("admin/getplayeradmin", { locals, player, layout: adminLayout } );
  } catch (error) {
    console.log(error);
  }
};

exports.getPlayer = async (request, response) => { //** player upload page
  try {
    const locals = {
      title: "Omed Basketball Admin Player Upload Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Admin, Player, Upload, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Admin Player Upload Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };

    response.render("admin/getplayer", { locals, layout: adminLayout } );
  } catch (error) {
    console.log(error);
  }
};


exports.getPlayerUpdate = async (request, response) => { //** player update page
  try {
    const locals = {
      title: "Omed Basketball Admin Player Update Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Admin, Player, Update, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Admin Player Update Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };

    const player = await Player.findOne( { _id: request.params.id } );

    response.render("admin/getplayerupdate", { locals, player, layout: adminLayout } );
  } catch (error) {
    console.log(error);
  }
};