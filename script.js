/* TYPING EFFECT */

const words = [
  "Penetration Tester",
  "Security Researcher",
  "Ethical Hacker",
  "Cybersecurity Student"
];

let wordIndex = 0;
let letterIndex = 0;
let currentWord = "";
let isDeleting = false;

const typing = document.getElementById("typing");

function typeEffect(){

  currentWord = words[wordIndex];

  if(!isDeleting){

    typing.textContent = currentWord.substring(0, letterIndex + 1);

    letterIndex++;

    if(letterIndex === currentWord.length){

      isDeleting = true;

      setTimeout(typeEffect, 1500);

      return;
    }

  }else{

    typing.textContent = currentWord.substring(0, letterIndex - 1);

    letterIndex--;

    if(letterIndex === 0){

      isDeleting = false;

      wordIndex++;

      if(wordIndex === words.length){

        wordIndex = 0;

      }

    }

  }

  setTimeout(typeEffect, isDeleting ? 50 : 100);

}

typeEffect();

/* SCROLL ANIMATION */

const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if(entry.isIntersecting){

      entry.target.classList.add("show");

    }

  });

}, {
  threshold:0.2
});

cards.forEach(card => {
  observer.observe(card);
});