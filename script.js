const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+-=[]{}<>?/";

const password = document.getElementById("password");
const length = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

length.oninput = function () {
    lengthValue.textContent = this.value;
};

function generatePassword() {

    let characters = "";

    if (document.getElementById("uppercase").checked)
        characters += upperCase;

    if (document.getElementById("lowercase").checked)
        characters += lowerCase;

    if (document.getElementById("numbers").checked)
        characters += numbers;

    if (document.getElementById("symbols").checked)
        characters += symbols;

    if (characters === "") {
        alert("Please select at least one option!");
        return;
    }

    let generatedPassword = "";

    for (let i = 0; i < length.value; i++) {
        generatedPassword += characters.charAt(
            Math.floor(Math.random() * characters.length)
        );
    }

    password.value = generatedPassword;

    checkStrength(generatedPassword);
}

function copyPassword() {

    if (password.value === "") {
        alert("Generate a password first!");
        return;
    }

    navigator.clipboard.writeText(password.value);

    alert("✅ Password copied successfully!");
}

function checkStrength(pass) {

    const strength = document.getElementById("strength-fill");

    let score = 0;

    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    switch (score) {

        case 1:
            strength.style.width = "25%";
            strength.style.background = "red";
            break;

        case 2:
            strength.style.width = "50%";
            strength.style.background = "orange";
            break;

        case 3:
            strength.style.width = "75%";
            strength.style.background = "gold";
            break;

        case 4:
            strength.style.width = "100%";
            strength.style.background = "green";
            break;

        default:
            strength.style.width = "0%";
    }
}
