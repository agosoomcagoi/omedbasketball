"use strict";


const staffUpdateForm = document.getElementById("staffupdateform");
const staffNameUpdate = document.getElementById("staffname");
const staffRoleUpdate = document.getElementById("staffrole");

//! FORM inputs validation
const validateStaffUpdateFormInputs = () => {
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
staffUpdateForm.addEventListener( "submit", e => {
    e.preventDefault();
    validateStaffUpdateFormInputs();

    // there are no errors ....
    if ( !staffNameUpdate.classList.contains("error") && !staffRoleUpdate.classList.contains("error") ) {
        e.target.submit();
        form.reset(); // and reset the form
        return false;
    }
} );