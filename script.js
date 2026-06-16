// =========================
// LOADER
// =========================

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader").style.display = "none";

    }, 2500);

});

// =========================
// MATRIX BACKGROUND
// =========================

const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters =
"ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890@#$%^&*()";

const fontSize = 16;
const columns = Math.floor(canvas.width / fontSize);

const drops = [];

for (let i = 0; i < columns; i++) {
    drops[i] = 1;
}

function drawMatrix() {

    ctx.fillStyle = "rgba(2,6,23,0.08)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#00ff88";
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {

        const text =
            letters[Math.floor(
                Math.random() * letters.length
            )];

        ctx.fillText(
            text,
            i * fontSize,
            drops[i] * fontSize
        );

        if (
            drops[i] * fontSize > canvas.height &&
            Math.random() > 0.975
        ) {
            drops[i] = 0;
        }

        drops[i]++;
    }
}

setInterval(drawMatrix, 35);

window.addEventListener("resize", () => {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

});

// =========================
// TYPING EFFECT
// =========================

const typingText =
document.getElementById("typingText");

const messages = [

    "Generating Military Grade Passwords...",
    "Scanning Security Vulnerabilities...",
    "Building Quantum Resistant Passwords...",
    "Protecting Your Digital Identity...",
    "CyberShield Security Systems Online..."

];

let msgIndex = 0;
let charIndex = 0;

function typeWriter() {

    if (charIndex < messages[msgIndex].length) {

        typingText.textContent +=
            messages[msgIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeWriter, 50);

    } else {

        setTimeout(() => {

            typingText.textContent = "";

            charIndex = 0;

            msgIndex++;

            if (msgIndex >= messages.length) {
                msgIndex = 0;
            }

            typeWriter();

        }, 1800);
    }
}

typeWriter();

// =========================
// DOM ELEMENTS
// =========================

const passwordField =
document.getElementById("password");

const copyBtn =
document.getElementById("copyBtn");

const generateBtn =
document.getElementById("generateBtn");

const uppercase =
document.getElementById("uppercase");

const lowercase =
document.getElementById("lowercase");

const numbers =
document.getElementById("numbers");

const symbols =
document.getElementById("symbols");

const lengthSlider =
document.getElementById("lengthSlider");

const lengthValue =
document.getElementById("lengthValue");

const strengthFill =
document.getElementById("strengthFill");

const strengthText =
document.getElementById("strengthText");

const entropy =
document.getElementById("entropy");

const historyList =
document.getElementById("historyList");

const exportBtn =
document.getElementById("exportBtn");

// =========================
// PASSWORD SETTINGS
// =========================

const upperChars =
"ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const lowerChars =
"abcdefghijklmnopqrstuvwxyz";

const numberChars =
"0123456789";

const symbolChars =
"!@#$%^&*()_+{}[]<>?/";

// =========================
// STATS
// =========================

let totalGenerated = 0;
let strongPasswords = 0;
let weakPasswords = 0;
let totalLength = 0;

const generatedCount =
document.getElementById("generatedCount");

const strongCount =
document.getElementById("strongCount");

const weakCount =
document.getElementById("weakCount");

const avgLength =
document.getElementById("avgLength");

// =========================
// SLIDER
// =========================

lengthSlider.addEventListener("input", () => {

    lengthValue.textContent =
        lengthSlider.value;

});

// =========================
// GENERATE PASSWORD
// =========================

generateBtn.addEventListener(
    "click",
    generatePassword
);

function generatePassword() {

    let chars = "";

    if (uppercase.checked)
        chars += upperChars;

    if (lowercase.checked)
        chars += lowerChars;

    if (numbers.checked)
        chars += numberChars;

    if (symbols.checked)
        chars += symbolChars;

    if (chars === "") {

        alert(
            "Please select at least one character type."
        );

        return;
    }

    let password = "";

    for (let i = 0; i < lengthSlider.value; i++) {

        const random =
            Math.floor(
                Math.random() * chars.length
            );

        password += chars[random];
    }

    passwordField.value = password;

    updateStrength(password);

    calculateEntropy(password);

    saveHistory(password);

    updateStats(password);
}

// =========================
// COPY PASSWORD
// =========================

copyBtn.addEventListener("click", () => {

    if (passwordField.value === "") {

        alert(
            "Generate a password first."
        );

        return;
    }

    navigator.clipboard.writeText(
        passwordField.value
    );

    copyBtn.innerHTML = "✅";

    setTimeout(() => {

        copyBtn.innerHTML = "📋";

    }, 1500);
});

// =========================
// STRENGTH ANALYSIS
// =========================

function updateStrength(password) {

    const len = password.length;

    if (len < 10) {

        strengthFill.style.width = "30%";
        strengthFill.style.background = "#ef4444";

        strengthText.innerText =
            "Weak";

    }
    else if (len < 16) {

        strengthFill.style.width = "60%";
        strengthFill.style.background = "#f59e0b";

        strengthText.innerText =
            "Medium";
    }
    else if (len < 24) {

        strengthFill.style.width = "85%";
        strengthFill.style.background = "#22c55e";

        strengthText.innerText =
            "Strong";
    }
    else {

        strengthFill.style.width = "100%";
        strengthFill.style.background = "#00ffff";

        strengthText.innerText =
            "Excellent";
    }
}

// =========================
// ENTROPY SCORE
// =========================

function calculateEntropy(password) {

    const poolSize = 94;

    const score =
        Math.round(
            password.length *
            Math.log2(poolSize)
        );

    entropy.innerText = score;
}

// =========================
// HISTORY STORAGE
// =========================

let history =
JSON.parse(
    localStorage.getItem("history")
) || [];

function saveHistory(password) {

    history.unshift(password);

    if (history.length > 10) {
        history.pop();
    }

    localStorage.setItem(
        "history",
        JSON.stringify(history)
    );

    renderHistory();
}

function renderHistory() {

    historyList.innerHTML = "";

    history.forEach(pass => {

        historyList.innerHTML += `
            <li>${pass}</li>
        `;
    });
}

renderHistory();

// =========================
// EXPORT HISTORY
// =========================

exportBtn.addEventListener(
    "click",
    () => {

        const content =
            history.join("\n");

        const blob =
            new Blob(
                [content],
                { type: "text/plain" }
            );

        const url =
            URL.createObjectURL(blob);

        const a =
            document.createElement("a");

        a.href = url;

        a.download =
            "cybershield-passwords.txt";

        a.click();

        URL.revokeObjectURL(url);
    }
);

// =========================
// ANIMATED COUNTER
// =========================

function animateCounter(
    element,
    target
) {

    let current = 0;

    const interval =
        setInterval(() => {

            current++;

            element.innerText =
                current;

            if (current >= target) {

                clearInterval(interval);
            }

        }, 30);
}

// =========================
// UPDATE STATS
// =========================

function updateStats(password) {

    totalGenerated++;

    totalLength += password.length;

    if (password.length >= 16) {
        strongPasswords++;
    } else {
        weakPasswords++;
    }

    generatedCount.innerText =
        totalGenerated;

    strongCount.innerText =
        strongPasswords;

    weakCount.innerText =
        weakPasswords;

    avgLength.innerText =
        Math.round(
            totalLength /
            totalGenerated
        );
}

// =========================
// STARTUP COUNTERS
// =========================

animateCounter(
    generatedCount,
    0
);

animateCounter(
    strongCount,
    0
);

animateCounter(
    weakCount,
    0
);

animateCounter(
    avgLength,
    0
);