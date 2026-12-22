"use strict";


const History = require("../../../models/History");
const adminLayout = "../views/layouts/admin";

exports.getHistoryAdmin = async (request, response) => { //** history admin view page
  try {
    const locals = {
      title: "Omed Basketball Admin Franchise History Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Admin, Franchise, History, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Admin Franchise History Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };
    
    const histories = await History.find();

    response.render("admin/gethistoryadmin", { locals, histories, layout: adminLayout } );
  } catch (error) {
    console.log(error);
  }
};

exports.getHistory = async (request, response) => { //** upload history page
  try {
    const locals = {
      title: "Omed Basketball Admin Franchise History Upload Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Admin, Franchise, History, Upload, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Admin Franchise History Upload Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };

    // response.render("admin/gethistory", { locals, layout: adminLayout });
  } catch (error) {
    console.log(error);
  }
};

exports.getHistoryUpdate = async (request, response) => { //** history update page
  try {
    const locals = {
      title: "Omed Basketball Admin Franchise History Update Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Admin, Franchise, History, Update, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Admin Franchise History Update Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };

    const history = await History.findOne( { _id: request.params.id } );

    response.render("admin/gethistoryupdate", { locals, history, layout: adminLayout } );
  } catch (error) {
    console.log(error);
  }
};