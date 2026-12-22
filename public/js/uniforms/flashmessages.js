"use strict";


const alerts = document.querySelector(".alerts"); // get alerts div

if (alerts) {
  setTimeout( () => {// set timeout to remove alert after 5s
    alerts.style.display = "none";
  }, 5000);
}