"use strict";


const videoForm = document.getElementById("videoform");
const videoTitle = document.getElementById("videotitle");
const video = document.getElementById("video");

//! FORM inputs validation
const validateVideoFormInputs = () => {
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
videoForm.addEventListener( "submit", e => {
    e.preventDefault();
    validateVideoFormInputs();

    // there are no errors ....
    if ( !videoTitle.classList.contains("error") && !video.classList.contains("error") ) {
        e.target.submit();
        form.reset(); // and reset the form
        return false;
    }
} );