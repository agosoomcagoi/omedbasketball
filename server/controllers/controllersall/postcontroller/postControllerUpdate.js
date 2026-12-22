"use strict";


const Post = require("../../../models/Post");
const fs = require("fs");

exports.postPostUpdate = async (request, response) => { //** put/update post
  try {
    let postId = request.params.id;
    let postImageFile;
    let postImageUploadPath;
    let newPostImageName;

    if(!request.files || Object.keys(request.files).length === 0){
      console.log("File upload unsuccessful.");
    } else {
      fs.unlinkSync("./public/images/uploads/posts/" + request.body.postoldimage); // to remove the old image from the folder
      postImageFile = request.files.postimage;
      newPostImageName = Date.now()+"_"+postImageFile.name;
      postImageUploadPath = require("path").resolve("./") + "/public/images/uploads/posts/" + newPostImageName;

      postImageFile.mv(postImageUploadPath, function(error){
        if (error) {
          request.flash("errorMessage", "Sorry! Image path not found."); // feedback flash message
          return response.redirect(`/getpostupdate/${postId}`);
        }
      } );
    }

    const updatePost = {
      postauthor: request.body.postauthor,
      postheading: request.body.postheading,
      slug: request.body.postheading.replace(/\s+/g, "-").toLowerCase(), // create a slug (something to replace the spaces in the postheading).
      postbody: request.body.postbody,
      postimage: newPostImageName
    };

    await Post.findByIdAndUpdate(postId, updatePost);
    request.flash("successMessage", "Post updated successfully!"); // feedback flash message
    
    response.redirect(`/getpostupdate/${postId}`);
  } catch (error) {
    request.flash("errorMessage", "Sorry! Something went wrong."); // feedback flash message
    console.log(error);
    response.redirect("/getdashboard");
  }
};