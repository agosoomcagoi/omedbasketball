"use strict";


const posterOneForm = document.getElementById("posteroneform");
const posterOneText = document.getElementById("posteronetext");
const posterOneImage = document.getElementById("posteroneimage");

//! FORM inputs validation
const validatePosterOneFormInputs = () => {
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
posterOneForm.addEventListener( "submit", e => {
    e.preventDefault();
    validatePosterOneFormInputs();

    // there are no errors ....
    if ( !posterOneText.classList.contains("error") && !posterOneImage.classList.contains("error") ) {
        e.target.submit();
        form.reset(); // and reset the form
        return false;
    }
} );