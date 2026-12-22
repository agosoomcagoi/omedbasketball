"use strict";


const staffForm = document.getElementById("staffform");
const staffName = document.getElementById("staffname");
const staffRole = document.getElementById("staffrole");
const staffImage = document.getElementById("staffimage");

//! FORM inputs validation
const validateStaffFormInputs = () => {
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
staffForm.addEventListener( "submit", e => {
    e.preventDefault();
    validateStaffFormInputs();

    // there are no errors ....
    if ( !staffName.classList.contains("error") && !staffRole.classList.contains("error") && !staffImage.classList.contains("error") ) {
        e.target.submit();
        form.reset(); // and reset the form
        return false;
    }
} );