let gameSeq = [];
let userSeq = [];
let btns = ["red", "blue", "teal", "yellow"];
let started = false;
let level = 0;
let h2 = document.querySelector("h2");
let highScore = 0;

document.addEventListener("keypress", function () {
    if (started == false) {
        console.log("Game is started");
        started = true;
        levelUp();
    }
});

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash"); 
    }, 250);
}

function userFlash(btn) {
    btn.classList.add("userFlash"); 
    setTimeout(function () {
        btn.classList.remove("userFlash"); 
    }, 250);
}


function levelUp() {
    level++;
    userSeq = [];
    h2.innerText = `Level ${level} | Highest: ${highScore}`;
    let randInx = Math.floor(Math.random() * 4);
    let randColor = btns[randInx];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
}

function checkAns(idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length == gameSeq.length) {

            if (level > highScore) {
                highScore = level;
            }
            setTimeout(levelUp, 1000);
        }
    } else {
        h2.innerHTML = `Game over , your Score was <b> ${level}</b> <br> Press Any Key To Start Again.`
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function () {
            document.querySelector("body").style.backgroundColor = "white";

        })

        reset();
    }
}
function btnPress() {
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length - 1);
}

function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);
}

let allBtns = document.querySelectorAll(".red, .blue, .teal, .yellow");

for (btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}
