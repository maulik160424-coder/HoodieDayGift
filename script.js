
const hoodie = document.getElementById("hoodie");
const welcome = document.getElementById("welcome");
const letterScene = document.getElementById("letterScene");
const sparkles = document.getElementById("sparkles");
const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const letterContent = document.getElementById("letterContent");
const bonus = document.getElementById("bonus");
const bonusButton = document.getElementById("bonusButton");
const giftReveal = document.getElementById("giftReveal");
const giftBox = document.getElementById("giftBox");
const universe = document.getElementById("universe");
const finalScene = document.getElementById("finalScene");

console.log("Final scene found:", finalScene);

function typeWriter(element, text, speed = 35) {
    let i = 0;
    element.textContent = "";

    const typing = setInterval(() => {
        element.textContent += text.charAt(i);
        i++;

        if (i >= text.length) {
            clearInterval(typing);
            bonus.classList.remove("hidden");
        }
    }, speed);
}

hoodie.addEventListener("click", function () {
    welcome.classList.add("hidden");
    letterScene.classList.remove("hidden");
});

envelope.addEventListener("click", function () {

    sparkles.classList.remove("hidden");
    const message = "You are the most beautiful girl I have ever met in my entire life....You are the most adorable and cutest girlfie and yk the best girlfie in the world...I hugged you tightly..so tightly my baby and pecked your forehead..your cheeks..your chin..your lips...and your nose...and held your hands...ummmmmmmmaaa...and wrapped you like a cocoon...Happy Hoodie Day!";
    letter.classList.remove("hidden");

    letter.style.animation = "none";
    void letter.offsetWidth;
    letter.style.animation = "unfold 1s ease forwards, letterFloat 5s ease-in-out 1s infinite";
    setTimeout(() => {
        typeWriter(letterContent, message, 35);
    }, 1000);

    envelope.style.display = "none";
});

bonusButton.addEventListener("click", function () {
    bonusButton.style.display = "none";
    giftReveal.classList.remove("hidden");
});

giftBox.addEventListener("click", function () {
    giftReveal.classList.add("hidden");
    letterScene.classList.add("hidden");
    universe.classList.remove("hidden");
});

const memoryStars = document.querySelectorAll(".memory-star");
const starMessage = document.getElementById("starMessage");

console.log("Stars found:", memoryStars.length);
console.log("Message element:", starMessage);
let starTyping;
let clickedStars = new Set();
memoryStars.forEach(star => {
    star.addEventListener("click", function () {
        clickedStars.add(this);
        console.log("Stars discovered:", clickedStars.size);
       
        memoryStars.forEach(s => s.classList.remove("selected"));
        this.classList.add("selected");
        clearInterval(starTyping);

        const message = this.dataset.message;
        let i = 0;

        starMessage.textContent = "";

        starTyping = setInterval(() => {
            starMessage.textContent += message.charAt(i);
            i++;

            if (i >= message.length) {
                clearInterval(starTyping);

                if (clickedStars.size === 5) {
                    setTimeout(() => {
                        bonus.classList.add("hidden");
                        document.getElementById("finalScene").classList.remove("hidden");
                    }, 1800);
                }
            }
        }, 40);
    });
});

