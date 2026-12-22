"use strict";


const headlines = document.querySelector(".headlines");
let headlineCards = document.querySelectorAll(".headlinecard");

headlineCards = Array.from(headlineCards);
let currentIndex = 0;

let intervalInnerCode = () => {
  headlineCards[currentIndex].classList.remove("active");
  currentIndex = (currentIndex+1)%headlineCards.length;
  headlineCards[currentIndex].classList.add("active");
};

let animationInterval = setInterval( () => {
  intervalInnerCode();
}, 4000);

const getCurrentIndex = () => {
  return headlineCards.findIndex( headlineCard => {
    return headlineCard.classList.contains("active");
  } );
};

headlines.addEventListener("mouseover", () => {
  clearInterval(animationInterval);
} );

headlines.addEventListener("mouseleave", () => {
  animationInterval = setInterval( () => {
    intervalInnerCode();
  }, 4000);
} );