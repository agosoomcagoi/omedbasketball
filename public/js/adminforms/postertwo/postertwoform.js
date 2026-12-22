"use strict";


const posterTwoForm = document.getElementById("postertwoform");
const posterTwoText = document.getElementById("postertwotext");
const posterTwoImage = document.getElementById("postertwoimage");

//! FORM inputs validation
const validatePosterTwoFormInputs = () => {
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
posterTwoForm.addEventListener( "submit", e => {
    e.preventDefault();
    validatePosterTwoFormInputs();

    // there are no errors ....
    if ( !posterTwoText.classList.contains("error") && !posterTwoImage.classList.contains("error") ) {
        e.target.submit();
        form.reset(); // and reset the form
        return false;
    }
} );