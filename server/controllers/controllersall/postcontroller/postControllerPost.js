"use strict";


const Post = require("../../../models/Post");

exports.postPost = async (request, response) => { //** post/upload post
  try {
    let postImageFile;
    let postImageUploadPath;
    let newPostImageName;

    if (!request.files || Object.keys(request.files).length === 0) {
      console.log("File upload unsuccessful.");
    } else {
      postImageFile = request.files.postimage;
      newPostImageName = Date.now() + postImageFile.name;
      postImageUploadPath = require("path").resolve("./") + "/public/images/uploads/posts/" + newPostImageName;

      postImageFile.mv(postImageUploadPath, function (error) {
        if (error) {
          request.flash("errorMessage", "Sorry! Image path not found."); // feedback flash message
          return response.redirect("/getpost");
        }
      } );
    }

    try {
      const newPost = new Post( {
        postauthor: request.body.postauthor,
        postheading: request.body.postheading,
        slug: request.body.postheading.replace(/\s+/g, "-").toLowerCase(), // create a slug (something to replace the spaces in the postheading).
        postbody: request.body.postbody,
        postimage: newPostImageName
      } );

      await Post.create(newPost);
      request.flash("successMessage", "Post published successfully!"); // feedback flash message
      response.redirect("/getpost");
    } catch (error) {
      request.flash("errorMessage", "Sorry! Post not published. Please try again."); // feedback flash message
      response.redirect("/getpost");
      console.log(error);
    }
  } catch (error) {
    request.flash("errorMessage", "Sorry! Something went wrong."); // feedback flash message
    console.log(error);
    response.redirect("/getdashboard");
  }
};