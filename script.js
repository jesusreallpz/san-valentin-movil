const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const successScreen = document.getElementById("successScreen");

// Hacer que el "No" se mueva aleatoriamente
noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * 160 - 80;
    const y = Math.random() * 80 - 40;

    noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

// Mostrar pantalla bonita al hacer clic en "Sí"
yesBtn.addEventListener("click", () => {
    successScreen.classList.add("show");
});
