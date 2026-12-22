"use strict";


const videoUpdateForm = document.getElementById("videoupdateform");
const videoTitleUpdate = document.getElementById("videotitle");

//! FORM inputs validation
const validateVideoUpdateFormInputs = () => {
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
videoUpdateForm.addEventListener( "submit", e => {
    e.preventDefault();
    validateVideoUpdateFormInputs();

    // there are no errors ....
    if ( !videoTitleUpdate.classList.contains("error") ) {
        e.target.submit();
        form.reset(); // and reset the form
        return false;
    }
} );