const generateBtn = document.getElementById("generate");
const result = document.getElementById("result");
const lengthInput = document.getElementById("length");
const copyBtn = document.getElementById("copy");

const chars =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*";

generateBtn.addEventListener("click", () => {
  let length = Number(lengthInput.value);

  if (length < 4) {
    alert("Escolha uma senha com pelo menos 4 caracteres");
    return;
  }

  let password = "";

  for (let i = 0; i < length; i++) {
    let random = Math.floor(Math.random() * chars.length);
    password += chars[random];
  }

  result.value = password;

  result.style.transform = "scale(1.05)";
  setTimeout(() => {
    result.style.transform = "scale(1)";
  }, 150);
});

copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(result.value);

  copyBtn.innerText = "Copiado!";

  setTimeout(() => {
    copyBtn.innerText = "Copiar";
  }, 2000);
});