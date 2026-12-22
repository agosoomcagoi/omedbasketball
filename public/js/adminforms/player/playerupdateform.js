"use strict";


const playerUpdateForm = document.getElementById("playerupdateform");
const playernameUpdate = document.getElementById("playername");
const playerdateofbirthUpdate = document.getElementById("playerdateofbirth");
const playerphonenumberUpdate = document.getElementById("playerphonenumber");
const playeremailUpdate = document.getElementById("playeremail");
const playerfeetUpdate = document.getElementById("playerfeet");
const playerinchesUpdate = document.getElementById("playerinches");
const playerweightUpdate = document.getElementById("playerweight");
const playerpositionUpdate = document.getElementById("playerposition");
const playernumberUpdate = document.getElementById("playernumber");
const playerjerseysizeUpdate = document.getElementById("playerjerseysize");
const playertracksuitsizeUpdate = document.getElementById("playertracksuitsize");
const playershoesizeUpdate = document.getElementById("playershoesize");
const playerwingspanUpdate = document.getElementById("playerwingspan");
const playerstandingreachUpdate = document.getElementById("playerstandingreach");
const playerexperienceUpdate = document.getElementById("playerexperience");
const playerdatesignedUpdate = document.getElementById("playerdatesigned");

//! FORM inputs validation
const validatePlayerUpdateFormInputs = () => {
    const inputs = document.querySelectorAll(".input");

    for ( const input of inputs ) { // loop inputs
        
        if ( input.value.trim() == "") {
            input.classList.add("error"); // display error
            input.parentElement.classList.add("error");
        }
    
        if ( inputs[3].value != "") { // "3" because the email is at the 1 index
            validatePlayerUpdateEmail(); // validate email
        }
    
        inputs[3].addEventListener( "keyup", () => { // if user starts typing ....
            validatePlayerUpdateEmail(); // validate the email field as he types
        } );
        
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

//! Email Validation
const validatePlayerUpdateEmail = () => {
    const emailRegex = /^([a-z\d\.-]+)@([a-z\d-]+)\.([a-z]{2,3})(\.[a-z]{2,3})?$/;
    const emailErrorText = document.querySelector(".errortext.playeremail");

    if ( !playeremailUpdate.value.match(emailRegex) ) { // if email address entered by user does not match email regex ...
        playeremailUpdate.classList.add("error"); // display error
        playeremailUpdate.parentElement.classList.add("error");
    
        if ( playeremailUpdate.value != "" ) {
            emailErrorText.innerText = "Please enter a valid email address.";
        } else {
            emailErrorText.innerText = "Can't be blank!";
        }
    } else {
        playeremailUpdate.classList.remove("error");
        playeremailUpdate.parentElement.classList.remove("error");
    }
};

//! submit FORM event
playerUpdateForm.addEventListener( "submit", e => {
    e.preventDefault();
    validatePlayerUpdateFormInputs();

    // there are no errors ....
    if (
        !playernameUpdate.classList.contains("error") &&
        !playerdateofbirthUpdate.classList.contains("error") &&
        !playerphonenumberUpdate.classList.contains("error") &&
        !playeremailUpdate.classList.contains("error") &&
        !playerfeetUpdate.classList.contains("error") &&
        !playerinchesUpdate.classList.contains("error") &&
        !playerweightUpdate.classList.contains("error") &&
        !playerpositionUpdate.classList.contains("error") &&
        !playernumberUpdate.classList.contains("error") &&
        !playerjerseysizeUpdate.classList.contains("error") &&
        !playertracksuitsizeUpdate.classList.contains("error") &&
        !playershoesizeUpdate.classList.contains("error") &&
        !playerwingspanUpdate.classList.contains("error") &&
        !playerstandingreachUpdate.classList.contains("error") &&
        !playerexperienceUpdate.classList.contains("error") &&
        !playerdatesignedUpdate.classList.contains("error")
    ) {
        e.target.submit();
        form.reset(); // and reset the form
        return false;
    }
} );