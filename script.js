function irAlMensaje() {
    window.location.href = "mensaje.html";
}

// Animación de corazones en canvas
const canvas = document.getElementById("corazones");
const ctx = canvas.getContext("2d");

let corazones = [];
let ancho, alto;

function ajustarTamano() {
    ancho = canvas.width = window.innerWidth;
    alto = canvas.height = window.innerHeight;
}
window.addEventListener("resize", ajustarTamano);
ajustarTamano();

function crearCorazon() {
    return {
        x: Math.random() * ancho,
        y: alto + 20,
        size: Math.random() * 20 + 10,
        speed: Math.random() * 2 + 1
    };
}

for (let i = 0; i < 30; i++) {
    corazones.push(crearCorazon());
}

const imgCorazon = new Image();
imgCorazon.src = "assets/corazon.png";

imgCorazon.onload = () => {
    function dibujar() {
        ctx.clearRect(0, 0, ancho, alto);
        corazones.forEach(c => {
            ctx.drawImage(imgCorazon, c.x, c.y, c.size, c.size);
            c.y -= c.speed;
            if (c.y < -20) {
                c.x = Math.random() * ancho;
                c.y = alto + 20;
            }
        });
        requestAnimationFrame(dibujar);
    }
    dibujar();
};

