let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "red", "purple", "green"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

// Start game
document.addEventListener("keypress", function () {

    if (started == false) {
        started = true;

        levelUp();
    }

});

// Computer button flash
function btnFlash(btn) {

    btn.classList.add("flash");

    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);

}

// User button flash
function userFlash(btn) {

    btn.classList.add("userflash");

    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 250);

}

// Next level
function levelUp() {

    userSeq = [];

    level++;

    h2.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random() * btns.length);

    let randColor = btns[randIdx];

    let randBtn = document.querySelector(`.${randColor}`);

    gameSeq.push(randColor);

    btnFlash(randBtn);
}

// Button press
function btnpress() {

    if (started == false) {
        return;
    }

    let btn = this;

    userFlash(btn);

    let userColor = btn.classList[1];

    userSeq.push(userColor);

    checkAns(userSeq.length - 1);
}

// Check answer
function checkAns(idx) {

    if (userSeq[idx] === gameSeq[idx]) {

        if (userSeq.length == gameSeq.length) {

            setTimeout(function () {
                levelUp();
            }, 800);

        }

    } else {

        h2.innerHTML =
            `Game Over! Your score was <b>${level - 1}</b><br>Press any key to restart`;

        document.querySelector("body").style.backgroundColor = "red";

        setTimeout(function () {
            document.querySelector("body").style.backgroundColor = "white";
        }, 150);

        reset();
    }

}

// Get all buttons
let allbtns = document.querySelectorAll(".btn");

for (let btn of allbtns) {
    btn.addEventListener("click", btnpress);
}

// Reset game
function reset() {

    started = false;

    gameSeq = [];
    userSeq = [];

    level = 0;
}