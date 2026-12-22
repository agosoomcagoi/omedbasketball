"use strict";


const historyForm = document.getElementById("historyform");
const historyTextOne = document.getElementById("historytextone");
const historyOwnerName = document.getElementById("historyownername");
const historyImage = document.getElementById("historyimage");

//! FORM inputs validation
const validateHistoryFormInputs = () => {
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
historyForm.addEventListener( "submit", e => {
    e.preventDefault();
    validateHistoryFormInputs();

    // there are no errors ....
    if ( !historyTextOne.classList.contains("error") && !historyOwnerName.classList.contains("error") && !historyImage.classList.contains("error") ) {
        e.target.submit();
        form.reset(); // and reset the form
        return false;
    }
} );