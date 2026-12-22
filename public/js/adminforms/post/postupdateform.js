"use strict";


const postUpdateForm = document.getElementById("postupdateform");
const postAuthorUpdate = document.getElementById("postauthor");
const postHeadingUpdate = document.getElementById("postheading");
const postBodyUpdate = document.getElementById("postbody");

//! FORM inputs validation
const validatePostUpdateFormInputs = () => {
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
postUpdateForm.addEventListener( "submit", e => {
    e.preventDefault();
    validatePostUpdateFormInputs();

    // there are no errors ....
    if ( !postAuthorUpdate.classList.contains("error") && !postHeadingUpdate.classList.contains("error") && !postBodyUpdate.classList.contains("error") ) {
        e.target.submit();
        form.reset(); // and reset the form
        return false;
    }
} );