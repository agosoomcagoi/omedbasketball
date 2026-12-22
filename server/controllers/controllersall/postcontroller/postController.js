"use strict";


const Post = require("../../../models/Post");
const adminLayout = "../views/layouts/admin";

exports.getPostsAdmin = async (request, response) => { //** posts view (ADMIN MODE)
  try {
    const locals = {
      title: "Omed Basketball Admin Post Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Admin, Post, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Admin Post Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };
    
    const postsAdmin = await Post.aggregate( [ {$sort: { createdAt: -1 } } ] ).exec(); // newest post at the top

    response.render("admin/getpostsadmin", { locals, postsAdmin, layout: adminLayout } );
  } catch (error) {
    console.log(error);
  }
};

exports.getPost = async (request, response) => { //** post upload page
  try {
    const locals = {
      title: "Omed Basketball Admin Post Upload Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Admin, Post, Upload, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Admin Post Upload Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };

    response.render("admin/getpost", { locals, layout: adminLayout });
  } catch (error) {
    console.log(error);
  }
};

exports.getPostUpdate = async (request, response) => { //** post update page
  try {
    const locals = {
      title: "Omed Basketball Admin Post Update Developed By AGO SOO McAGO",
      keywords: "Omed, Basketball, Admin, Post, Update, Developed, AGO, SOO, McAGO",
      description: "Omed Basketball Admin Post Update Developed By AGO SOO McAGO",
      author: "AGO SOO McAGO"
    };

    const post = await Post.findOne( { _id: request.params.id } );

    response.render("admin/getpostupdate", { locals, post, layout: adminLayout } );
  } catch (error) {
    console.log(error);
  }
};