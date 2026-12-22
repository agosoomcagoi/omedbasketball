"use strict";


const postForm = document.getElementById("postform");
const postAuthor = document.getElementById("postauthor");
const postHeading = document.getElementById("postheading");
const postBody = document.getElementById("postbody");
const postImage = document.getElementById("postimage");

//! FORM inputs validation
const validatePostFormInputs = () => {
    const inputs = document.querySelectorAll(".input");

    for ( const input of inputs ) { // loop inputs
        
        if ( input.value.trim() == "") {
            input.classList.add("error"); // display error
            input.parentElement.classList.add("error");
        }

        input.addEventListener( "keyup", () => {
            if ( input.value != "" ) { // if input field is not empty ....
                input.classList.remove("error"); // remove error
                input.parentElement.classList.remove("error");
            } else {
                input.classList.add("error");
                input.parentElement.classList.add("error");
            }
        } );
    }
};

//! submit FORM event
postForm.addEventListener( "submit", e => {
    e.preventDefault();
    validatePostFormInputs();

    // there are no errors ....
    if (
        !postAuthor.classList.contains("error") && !postHeading.classList.contains("error") &&
        !postBody.classList.contains("error") && !postImage.classList.contains("error")
    ) {
        e.target.submit();
        form.reset(); // and reset the form
        return false;
    }
} );