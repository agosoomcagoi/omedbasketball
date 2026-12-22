"use strict";


const Post = require("../../../models/Post");
const fs = require("fs");

exports.deletePost = async (request, response) => { //! delete post
  try {
    const postId = request.params.id;
    
    const deletingPost = await Post.findOneAndDelete( {_id: postId} ); // find the photo from the database

    const { postimage } = deletingPost;
    
    if (postimage) {
      const postImagePath = require("path").resolve("./") + "/public/images/uploads/posts/" + postimage;
      fs.unlinkSync(postImagePath);
    } else {
      request.flash("errorMessage", "Sorry! Image path not found."); // feedback flash message
      return response.redirect("/getpostsadmin");
    }

    request.flash("successMessage", "Post deleted successfully!"); // feedback flash message
    response.redirect("/getpostsadmin");
  } catch (error) {
    request.flash("errorMessage", "Sorry! Something went wrong."); // feedback flash message
    console.log(error + "Did not delete");
    response.redirect("/getdashboard");
  }
};