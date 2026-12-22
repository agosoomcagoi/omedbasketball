"use strict";


const posterOneUpdateForm = document.getElementById("posteroneupdateform");
const posterOneTextUpdate = document.getElementById("posteronetext");

//! FORM inputs validation
const validatePosterOneUpdateFormInputs = () => {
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
posterOneUpdateForm.addEventListener( "submit", e => {
    e.preventDefault();
    validatePosterOneUpdateFormInputs();

    // there are no errors ....
    if ( !posterOneTextUpdate.classList.contains("error") ) {
        e.target.submit();
        form.reset(); // and reset the form
        return false;
    }
} );