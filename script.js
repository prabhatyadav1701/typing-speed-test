const paragraph = document.querySelector(".paragraph");
const textarea = document.querySelector("textarea");
const timeTag = document.querySelector(".time");
const mistakeTag = document.querySelector(".mistake");
const wpmTag = document.querySelector(".wpm");
const accuracyTag = document.querySelector(".accuracy");
const button = document.querySelector("button");

const popup = document.querySelector(".popup");
const finalWpm = document.querySelector(".final-wpm");
const finalMistakes = document.querySelector(".final-mistakes");
const finalAccuracy = document.querySelector(".final-accuracy");
const closeBtn = document.querySelector(".close-btn");

const paragraphs = [

    "JavaScript is one of the most popular programming languages in the world.",

    "Typing speed improves with regular practice and proper finger placement.",

    "Web development includes HTML CSS and JavaScript for building websites.",

    "Consistency and patience are important for becoming a good programmer.",

    "Frontend developers create beautiful and interactive user interfaces."

];

let text = "";
let timer;
let time = 60;
let charIndex = 0;
let characters;

loadParagraph();

function loadParagraph(){

    text = paragraphs[Math.floor(Math.random() * paragraphs.length)];

    paragraph.innerHTML = text
    .split("")
    .map(char => `<span>${char}</span>`)
    .join("");

    characters = document.querySelectorAll(".paragraph span");

    characters[0].classList.add("active");

}

textarea.addEventListener("input", () => {

    let typedText = textarea.value;

    if(time <= 0){
        return;
    }

    // START TIMER
    if(time === 60 && typedText.length === 1){

        timer = setInterval(() => {

            time--;

            timeTag.innerText = time;

            if(time === 0){

                clearInterval(timer);

                textarea.disabled = true;

                finalWpm.innerText = wpmTag.innerText;

                finalMistakes.innerText = mistakeTag.innerText;

                finalAccuracy.innerText = accuracyTag.innerText;

                popup.style.display = "flex";

            }

        },1000);

    }

    charIndex = typedText.length;

    characters.forEach(span => {

        span.classList.remove("correct");
        span.classList.remove("incorrect");
        span.classList.remove("active");

    });

    let mistakes = 0;

    for(let i=0; i<charIndex && i<characters.length; i++){

        if(typedText[i] === text[i]){

            characters[i].classList.add("correct");

        }
        else{

            characters[i].classList.add("incorrect");

            mistakes++;

        }

    }

    // ACTIVE CHARACTER
    if(characters[charIndex]){

        characters[charIndex].classList.add("active");

    }

    // UPDATE MISTAKES
    mistakeTag.innerText = mistakes;

    // UPDATE WPM
    let words = typedText
    .trim()
    .split(/\s+/)
    .filter(word => word !== "")
    .length;

    wpmTag.innerText = words;

    // UPDATE ACCURACY
    let accuracy = 0;

    if(charIndex > 0){

        accuracy =
        ((charIndex - mistakes) / charIndex) * 100;

    }

    accuracyTag.innerText = Math.floor(accuracy);

});

// RESET GAME
button.addEventListener("click", resetGame);

function resetGame(){

    clearInterval(timer);

    time = 60;

    charIndex = 0;

    textarea.value = "";

    textarea.disabled = false;

    timeTag.innerText = time;

    mistakeTag.innerText = 0;

    wpmTag.innerText = 0;

    accuracyTag.innerText = 0;

    popup.style.display = "none";

    loadParagraph();

}

// CLOSE POPUP
closeBtn.addEventListener("click", () => {

    popup.style.display = "none";

    resetGame();

});