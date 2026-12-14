const messages = [
    "An empty jar. Let's make some Cold Brew.",
    "Coarse grounds go in first.",
    "Cold water only. No heat allowed!",
    "12 hrs later: dark, smooth, ready.",
    "Poured and chilled. Enjoy!!",
    "Almost gone...",
    "All done!!"
];

const buttons = [
    "Add Coffee Grounds",
    "Pour Cold Water",
    "Let It Steep",
    "Strain Over Ice",
    "Take a Sip",
    "Last Sip",
    "Make Another Batch"
];

const pictures = document.querySelectorAll(".f");
const art = document.getElementById("art");
const say = document.getElementById("say");
const go = document.getElementById("go");
const count = document.getElementById("n");

let step = 0;
let batches = 0;

function showStep() {
    for (let i = 0; i < pictures.length; i++) {
        pictures[i].classList.remove("on");
    }

    pictures[step].classList.add("on");

    say.textContent = messages[step];
    go.textContent = buttons[step];
}
function nextStep() {

    step++;

    if (step >= pictures.length) {
        step = 0;
    }

    if (step === 6) {
        batches++;
        count.textContent = batches;
    }

    showStep();

    art.classList.remove("shake");
    void art.offsetWidth;
    art.classList.add("shake");
}

go.addEventListener("click", nextStep);
art.addEventListener("click", nextStep);

art.addEventListener("animationend", function () {
    art.classList.remove("shake");
});

showStep();