"use strict";


const scheduleForm = document.getElementById("scheduleform");
const scheduleOpponent = document.getElementById("scheduleopponent");
const scheduleOpponentImage = document.getElementById("scheduleopponentimage");
const scheduleDateTime = document.getElementById("scheduledatetime");
const scheduleArena = document.getElementById("schedulearena");
const scheduleHomeAway = document.getElementById("schedulehomeaway");
const scheduleGameType = document.getElementById("schedulegametype");
const scheduleTv = document.getElementById("scheduletv");
const scheduleRadio = document.getElementById("scheduleradio");

//! FORM inputs validation
const validateScheduleFormInputs = () => {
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
scheduleForm.addEventListener( "submit", e => {
    e.preventDefault();
    validateScheduleFormInputs();

    // there are no errors ....
    if (
        !scheduleOpponent.classList.contains("error") &&
        !scheduleOpponentImage.classList.contains("error") &&
        !scheduleDateTime.classList.contains("error") &&
        !scheduleArena.classList.contains("error") &&
        !scheduleHomeAway.classList.contains("error") &&
        !scheduleGameType.classList.contains("error") &&
        !scheduleTv.classList.contains("error") &&
        !scheduleRadio.classList.contains("error")
       ) {
        e.target.submit();
        form.reset(); // and reset the form
        return false;
    }
} );