"use strict";


const historyUpdateForm = document.getElementById("historyupdateform");
const historyTextOneUpdate = document.getElementById("historytextone");
const historyOwnerNameUpdate = document.getElementById("historyownername");


//! FORM inputs validation
const validateHistoryUpdateFormInputs = () => {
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
historyUpdateForm.addEventListener( "submit", e => {
    e.preventDefault();
    validateHistoryUpdateFormInputs();

    // there are no errors ....
    if (  !historyTextOneUpdate.classList.contains("error") && !historyOwnerNameUpdate.classList.contains("error") ) {
        e.target.submit();
        form.reset(); // and reset the form
        return false;
    }
} );