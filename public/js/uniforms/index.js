"use strict";


const navButton = document.querySelector(".navbutton"); // grabs the burger button.
const nav = document.querySelector("nav"); // grabs the nav element.

// toggle navigation button
navButton.addEventListener( "click", () => {
    navButton.classList.toggle("open");
    nav.classList.toggle("open");
} );
//! navigation end

const displayMessage = document.querySelector(".alerts");; // get alerts div

if (displayMessage) {
  setTimeout( () => {// set timeout to remove alert after 4s
    displayMessage.classList.add("alertshide");
  }, 4000);
}
//! display messages (i.e. connect-flash) end

const collapsibles = document.getElementsByClassName("collapsible");
let i;

for (i = 0; i < collapsibles.length; i++) {
  collapsibles[i].addEventListener("click", function() {
    this.classList.toggle("active");
    const content = this.nextElementSibling;
    if (content.style.maxHeight){
      content.style.maxHeight = null;
    } else {
      content.style.maxHeight = content.scrollHeight + "px";
    } 
  } );
}
//! admin button collapsibles