const characters =
"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";

function generatePassword(){

let password = "";

for(let i=0;i<12;i++){

password += characters.charAt(
Math.floor(Math.random()*characters.length)
);

}

document.getElementById("password").value = password;

}

function copyPassword(){

const password =
document.getElementById("password");

password.select();
password.setSelectionRange(0,99999);

navigator.clipboard.writeText(password.value);

alert("Password Copied!");

}
