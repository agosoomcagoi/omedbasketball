"use strict";


const scheduleUpdateForm = document.getElementById("scheduleupdateform");
const scheduleOpponentUpdate = document.getElementById("scheduleopponent");
const scheduleDateTimeUpdate = document.getElementById("scheduledatetime");
const scheduleArenaUpdate = document.getElementById("schedulearena");
const scheduleHomeAwayUpdate = document.getElementById("schedulehomeaway");
const scheduleGameTypeUpdate = document.getElementById("schedulegametype");
const scheduleTvUpdate = document.getElementById("scheduletv");
const scheduleRadioUpdate = document.getElementById("scheduleradio");

//! FORM inputs validation
const validateScheduleUpdateFormInputs = () => {
    const inputs = document.querySelectorAll(".input");

    for ( const input of inputs ) { // loop inputs
        
        if ( input.value.trim() == "" ) {
            input.classList.add("error"); // add error class to the input field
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
scheduleUpdateForm.addEventListener( "submit", e => {
    e.preventDefault();
    validateScheduleUpdateFormInputs();

    // there are no errors ....
    if (
        !scheduleOpponentUpdate.classList.contains("error") &&
        !scheduleDateTimeUpdate.classList.contains("error") &&
        !scheduleArenaUpdate.classList.contains("error") &&
        !scheduleHomeAwayUpdate.classList.contains("error") &&
        !scheduleGameTypeUpdate.classList.contains("error") &&
        !scheduleTvUpdate.classList.contains("error") &&
        !scheduleRadioUpdate.classList.contains("error")
       ) {
        e.target.submit();
        form.reset(); // and reset the form
        return false;
    }
} );