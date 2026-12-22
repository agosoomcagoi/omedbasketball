"use strict";


const playerForm = document.getElementById("playerform");
const playername = document.getElementById("playername");
const playerdateofbirth = document.getElementById("playerdateofbirth");
const playerphonenumber = document.getElementById("playerphonenumber");
const playeremail = document.getElementById("playeremail");
const playerfeet = document.getElementById("playerfeet");
const playerinches = document.getElementById("playerinches");
const playerweight = document.getElementById("playerweight");
const playerposition = document.getElementById("playerposition");
const playernumber = document.getElementById("playernumber");
const playerjerseysize = document.getElementById("playerjerseysize");
const playertracksuitsize = document.getElementById("playertracksuitsize");
const playershoesize = document.getElementById("playershoesize");
const playerwingspan = document.getElementById("playerwingspan");
const playerstandingreach = document.getElementById("playerstandingreach");
const playerexperience = document.getElementById("playerexperience");
const playerdatesigned = document.getElementById("playerdatesigned");
const playerimage = document.getElementById("playerimage");

//! FORM inputs validation
const validatePlayerFormInputs = () => {
    const inputs = document.querySelectorAll(".input");

    for ( const input of inputs ) { // loop inputs
        
        if ( input.value.trim() == "") {
            input.classList.add("error"); // display error
            input.parentElement.classList.add("error");
        }
    
        if ( inputs[3].value != "") { // "3" because the email is at the 1 index
            validatePlayerEmail(); // validate email
        }
    
        inputs[3].addEventListener( "keyup", () => { // if user starts typing ....
            validatePlayerEmail(); // validate the email field as he types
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
const validatePlayerEmail = () => {
    const emailRegex = /^([a-z\d\.-]+)@([a-z\d-]+)\.([a-z]{2,3})(\.[a-z]{2,3})?$/;
    const emailErrorText = document.querySelector(".errortext.playeremail");

    if ( !playeremail.value.match(emailRegex) ) { // if email address entered by user does not match email regex ...
        playeremail.classList.add("error"); // display error
        playeremail.parentElement.classList.add("error");
    
        if ( playeremail.value != "" ) {
            emailErrorText.innerText = "Please enter a valid email address.";
        } else {
            emailErrorText.innerText = "Can't be blank!";
        }
    } else {
        playeremail.classList.remove("error");
        playeremail.parentElement.classList.remove("error");
    }
};

//! submit FORM event
playerForm.addEventListener( "submit", e => {
    e.preventDefault();
    validatePlayerFormInputs();

    // there are no errors ....
    if (
        !playername.classList.contains("error") &&
        !playerdateofbirth.classList.contains("error") &&
        !playerphonenumber.classList.contains("error") &&
        !playeremail.classList.contains("error") &&
        !playerfeet.classList.contains("error") &&
        !playerinches.classList.contains("error") &&
        !playerweight.classList.contains("error") &&
        !playerposition.classList.contains("error") &&
        !playernumber.classList.contains("error") &&
        !playerjerseysize.classList.contains("error") &&
        !playertracksuitsize.classList.contains("error") &&
        !playershoesize.classList.contains("error") &&
        !playerwingspan.classList.contains("error") &&
        !playerstandingreach.classList.contains("error") &&
        !playerexperience.classList.contains("error") &&
        !playerdatesigned.classList.contains("error") &&
        !playerimage.classList.contains("error")
    ) {
        e.target.submit();
        form.reset(); // and reset the form
        return false;
    }
} );