const passwordField = document.getElementById("password");
const copyBtn = document.getElementById("copyBtn");
const generateBtn = document.getElementById("generateBtn");

const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");

const lengthSlider = document.getElementById("lengthSlider");
const lengthValue = document.getElementById("lengthValue");

const strengthFill = document.getElementById("strengthFill");
const strengthText = document.getElementById("strengthText");

const entropyText = document.getElementById("entropy");

const generatedCount = document.getElementById("generatedCount");
const strongCount = document.getElementById("strongCount");
const weakCount = document.getElementById("weakCount");
const avgLength = document.getElementById("avgLength");

const historyList = document.getElementById("historyList");
const exportBtn = document.getElementById("exportBtn");

let history =
JSON.parse(localStorage.getItem("history")) || [];

let totalGenerated = 0;
let strongPasswords = 0;
let weakPasswords = 0;
let totalLength = 0;

const upperChars =
"ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const lowerChars =
"abcdefghijklmnopqrstuvwxyz";

const numberChars =
"0123456789";

const symbolChars =
"!@#$%^&*()_+{}[]<>?/";

lengthSlider.addEventListener("input", () => {
    lengthValue.textContent = lengthSlider.value;
});

generateBtn.addEventListener("click", generatePassword);

function generatePassword(){

    let chars = "";

    if(uppercase.checked) chars += upperChars;
    if(lowercase.checked) chars += lowerChars;
    if(numbers.checked) chars += numberChars;
    if(symbols.checked) chars += symbolChars;

    if(chars === ""){
        alert("Select at least one option");
        return;
    }

    let password = "";

    for(let i=0;i<lengthSlider.value;i++){

        const random =
        Math.floor(Math.random() * chars.length);

        password += chars[random];
    }

    passwordField.value = password;

    updateStrength(password);

    calculateEntropy(password);

    saveHistory(password);

    updateStats(password);
}

copyBtn.addEventListener("click", ()=>{

    if(passwordField.value===""){
        alert("Generate a password first");
        return;
    }

    navigator.clipboard.writeText(
        passwordField.value
    );

    copyBtn.innerHTML="✅";

    setTimeout(()=>{
        copyBtn.innerHTML="📋";
    },1500);
});

function updateStrength(password){

    const len = password.length;

    if(len < 10){

        strengthFill.style.width="30%";
        strengthFill.style.background="red";
        strengthText.innerText="Weak";

    }
    else if(len < 16){

        strengthFill.style.width="60%";
        strengthFill.style.background="orange";
        strengthText.innerText="Medium";

    }
    else if(len < 24){

        strengthFill.style.width="85%";
        strengthFill.style.background="lime";
        strengthText.innerText="Strong";

    }
    else{

        strengthFill.style.width="100%";
        strengthFill.style.background="cyan";
        strengthText.innerText="Excellent";
    }
}

function calculateEntropy(password){

    const poolSize = 94;

    const entropy =
    Math.round(
    password.length *
    Math.log2(poolSize)
    );

    entropyText.innerText = entropy;
}

function saveHistory(password){

    history.unshift(password);

    if(history.length > 10){
        history.pop();
    }

    localStorage.setItem(
        "history",
        JSON.stringify(history)
    );

    renderHistory();
}

function renderHistory(){

    historyList.innerHTML="";

    history.forEach(pass=>{

        historyList.innerHTML += `
        <li>${pass}</li>
        `;
    });
}

function updateStats(password){

    totalGenerated++;

    totalLength += password.length;

    if(password.length >= 16){
        strongPasswords++;
    }
    else{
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

exportBtn.addEventListener("click",()=>{

    const content =
    history.join("\n");

    const blob =
    new Blob([content],
    {
        type:"text/plain"
    });

    const url =
    URL.createObjectURL(blob);

    const a =
    document.createElement("a");

    a.href = url;
    a.download =
    "password-history.txt";

    a.click();

    URL.revokeObjectURL(url);
});

renderHistory();

const typingText =
document.getElementById("typingText");

const texts = [
"Generating Military Grade Passwords...",
"Scanning Security Vulnerabilities...",
"Building Quantum Resistant Passwords...",
"Protecting Your Digital Identity..."
];

let textIndex = 0;
let charIndex = 0;

function typeEffect(){

    if(charIndex <
       texts[textIndex].length){

        typingText.textContent +=
        texts[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect,50);

    }else{

        setTimeout(()=>{
            typingText.textContent="";
            charIndex=0;

            textIndex++;

            if(textIndex >= texts.length){
                textIndex=0;
            }

            typeEffect();

        },1500);
    }
}

typeEffect();