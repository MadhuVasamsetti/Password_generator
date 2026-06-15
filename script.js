const password = document.getElementById("password");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

const slider = document.getElementById("lengthSlider");
const lengthValue = document.getElementById("lengthValue");

const strengthFill = document.getElementById("strengthFill");
const strengthText = document.getElementById("strengthText");

slider.addEventListener("input", () => {
    lengthValue.innerText = slider.value;
});

const chars =
"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";

generateBtn.addEventListener("click", () => {

    let pass = "";

    for(let i=0;i<slider.value;i++){

        const random =
        Math.floor(Math.random() * chars.length);

        pass += chars[random];
    }

    password.value = pass;

    updateStrength(slider.value);
});

copyBtn.addEventListener("click", () => {

    if(password.value===""){
        alert("Generate password first");
        return;
    }

    navigator.clipboard.writeText(password.value);

    copyBtn.innerHTML = "✅";

    setTimeout(()=>{
        copyBtn.innerHTML="📋";
    },1500);
});

function updateStrength(length){

    if(length < 10){

        strengthFill.style.width="30%";
        strengthFill.style.background="red";
        strengthText.innerText="Weak";

    }
    else if(length < 20){

        strengthFill.style.width="65%";
        strengthFill.style.background="orange";
        strengthText.innerText="Medium";

    }
    else{

        strengthFill.style.width="100%";
        strengthFill.style.background="lime";
        strengthText.innerText="Strong";
    }
}