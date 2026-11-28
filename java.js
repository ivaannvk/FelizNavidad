const botonInicio = document.getElementById("botonInicio");
const bienvenida = document.querySelector(".bienvenida");
const seccionRegalo = document.getElementById("seccionRegalo");
const cajaRegalo = document.getElementById("cajaRegalo");
const botonAbrir = document.getElementById("botonAbrir");
const mensajeRegalo = document.getElementById("mensajeRegalo");

// ELEMENTOS DE LA CARTA
const seccionCarta = document.getElementById("seccionCarta");
const sobre = document.getElementById("sobre");
const carta = document.getElementById("carta");
const textoCarta = document.getElementById("textoCarta");
const firma = document.getElementById("firma");

/* MOSTRAR EL REGALO */
botonInicio.addEventListener("click", () => {
    bienvenida.hidden = true;
    seccionRegalo.hidden = false;
});

/* ABRIR EL REGALO */
botonAbrir.addEventListener("click", () => {
    cajaRegalo.textContent = "💝";
    mensajeRegalo.hidden = false;
    botonAbrir.hidden = true;
    seccionCarta.hidden = false;
});

/* APERTURA DE LA CARTA */
sobre.addEventListener("click", () => {
    sobre.classList.add("oculto");
    carta.hidden = false;
    escribirCarta();
});

/* EFECTO DE ESCRITURA */
let intervaloCarta = null;

function escribirCarta() {
    const mensaje = `Quería aprovechar estas fechas para decirte algo.

A veces aparecen personas que, sin esperarlo,
consiguen hacer que determinados momentos
sean un poquito más especiales.

Y tú eres una de esas personas.

No sé qué nos deparará el futuro,
pero sí sé que me alegra haberte conocido.

Espero que esta Navidad te regale
tantos momentos bonitos como los que mereces.`;

    if (intervaloCarta) {
        clearInterval(intervaloCarta);
    }

    let posicion = 0;
    textoCarta.textContent = "";
    firma.hidden = true;

    intervaloCarta = setInterval(() => {
        textoCarta.textContent += mensaje.charAt(posicion);
        posicion++;

        if (posicion >= mensaje.length) {
            clearInterval(intervaloCarta);
            intervaloCarta = null;
            firma.hidden = false;
        }
    }, 45);
}

/* GENERADOR DE NIEVE */
function crearNieve() {
    const copo = document.createElement("div");
    copo.classList.add("nieve");
    copo.textContent = "❄";
    copo.style.left = Math.random() * 100 + "vw";
    copo.style.fontSize = (Math.random() * 12 + 10) + "px";
    copo.style.animationDuration = (Math.random() * 5 + 5) + "s";
    document.body.appendChild(copo);

    setTimeout(() => {
        copo.remove();
    }, 10000);
}

setInterval(crearNieve, 300);

/* CALENDARIO DE ADVIENTO */
const botonCalendario = document.getElementById("botonCalendario");
const seccionCalendario = document.getElementById("seccionCalendario");
const calendario = document.getElementById("calendario");
const sorpresa = document.getElementById("sorpresa");
const tituloSorpresa = document.getElementById("tituloSorpresa");
const contenidoSorpresa = document.getElementById("contenidoSorpresa");
const cerrarSorpresa = document.getElementById("cerrarSorpresa");

// Cambia esta fecha solo para probar el calendario.
// Ejemplo: "2026-12-15" para probar el día 15 de diciembre de 2026.
const FECHA_PRUEBA = "2026-12-24"; 

const sorpresas = [
    { tipo: "foto", titulo: "Un primer recuerdo", contenido: "./img/foto1.jpg" },
    { tipo: "boleto", titulo: "Una tarde de cine", contenido: "🎬 VALE POR UNA TARDE DE CINE. Película, palomitas y buena compañía. ¡Tú eliges qué vemos!" },
    { tipo: "frase", titulo: "Mi recuerdo favorito", contenido: "No necesito que todos nuestros días sean perfectos. Me basta con que, entre tantos días normales, sigamos encontrando momentos que merezcan la pena recordar." },
    { tipo: "foto", titulo: "Un momento especial", contenido: "./img/foto2.jpg" },
    { tipo: "cancion", titulo: "Es la primera vez que dedico una cancion a alguien tan especial como lo eres tú", contenido: "./img/Melendi-Lapromesa.mp3" },
    { tipo: "foto", titulo: "Una sonrisa", contenido: "./img/foto3.jpg" },
    { tipo: "cancion", titulo: "Una canción que nos lleva al verano", contenido: "./img/SlappyLindooOo.mp3" },
    { tipo: "frase", titulo: "Un recuerdo que siempre guardaré", contenido: "Hay momentos que parecen pequeños cuando los vivimos, pero que con el tiempo se convierten en recuerdos que daríamos cualquier cosa por volver a sentir." },
    { tipo: "boleto", titulo: "Un paseo especial", contenido: "🚶 VALE POR UN PASEO SIN PRISAS. Elegimos un lugar bonito, disfrutamos del momento y creamos un nuevo recuerdo." },
    { tipo: "frase", titulo: "Lo que todavía nos espera", contenido: "Me gusta recordar todo lo que hemos vivido, pero todavía me hace más ilusión pensar en todas las experiencias, lugares y recuerdos que nos quedan por descubrir." },
    { tipo: "frase", titulo: "Disfrutar del presente", contenido: "No dejes que el pasado te impida disfrutar del presente ni que las dudas sobre el futuro te roben los momentos de hoy. Date tiempo, escucha lo que sientes y recuerda que no tienes que encontrar todas las respuestas ahora mismo." },
    { tipo: "boleto", titulo: "Una merienda", contenido: "☕ VALE POR UNA MERIENDA ESPECIAL. Algo rico, una buena conversación y un ratito para nosotros." },
    { tipo: "boleto", titulo: "Un plan sorpresa", contenido: "🎁 VALE POR UN PLAN SORPRESA. No preguntes demasiado, solo reserva un día para descubrirlo." },
    { tipo: "boleto", titulo: "Una cena especial", contenido: "🍽️ VALE POR UNA CENA ESPECIAL. Elegimos nuestro sitio favorito, disfrutamos de algo rico y compartimos una velada diferente." },
    { tipo: "foto", titulo: "Otro recuerdo bonito", contenido: "./img/foto4.jpg" },
    { tipo: "cancion", titulo: "Nuestra banda sonora", contenido: "./img/OMARCOURTZ-PORSIMAÑANANOESTOY.mp3" },
    { tipo: "boleto", titulo: "Una pequeña aventura", contenido: "🎡 VALE POR UNA AVENTURA JUNTOS. Un lugar nuevo, un plan improvisado y un recuerdo que guardar." },
    { tipo: "cancion", titulo: "Una canción especial", contenido: "./img/SlappyAv,NoTeTengoATí.mp3" },
    { tipo: "foto", titulo: "Un instante", contenido: "./img/foto5.jpg" },
    { tipo: "video", titulo: "Un pequeño vídeo", contenido: "./img/video1.mp4" },
    { tipo: "frase", titulo: "Un deseo navideño", contenido: "Espero que hayas disfrutado de estas pequeñas sorpresas." },
    { tipo: "video", titulo: "Un recuerdo en movimiento", contenido: "./img/video2.mp4" },
    { tipo: "frase", titulo: "Ya casi es Navidad", contenido: "Ojalá esta Navidad te regale tantos motivos para sonreír como los que tú has conseguido regalarme a mí. Que nunca te falten motivos para ser feliz y que cada pequeño momento se convierta en un recuerdo bonito. ¡Feliz Navidad coquito!" },
    { tipo: "foto", titulo: "La última sorpresa", contenido: "./img/foto6.jpg" }
];

let diasAbiertos = [];

try {
    const guardados = JSON.parse(localStorage.getItem("diasAbiertos") || "[]");

    if (Array.isArray(guardados)) {
        diasAbiertos = guardados.filter((dia) =>
            Number.isInteger(dia) && dia >= 1 && dia <= 24
        );
    }
} catch (error) {
    diasAbiertos = [];
}

function obtenerDiaDisponible() {
    const fecha = FECHA_PRUEBA
        ? new Date(FECHA_PRUEBA + "T12:00:00")
        : new Date();

    const año = fecha.getFullYear();
    const mes = fecha.getMonth();
    const dia = fecha.getDate();

    if (año < 2026 || (año === 2026 && mes < 11)) return 0;
    if (año === 2026 && mes === 11) return Math.min(dia, 24);
    return 24;
}

function crearCalendario() {
    calendario.innerHTML = "";
    const diaDisponible = obtenerDiaDisponible();

    for (let i = 1; i <= 24; i++) {
        const casilla = document.createElement("button");
        casilla.classList.add("casilla");
        casilla.type = "button";

        const numero = document.createElement("span");
        numero.textContent = i;

        const estado = document.createElement("small");

        if (i <= diaDisponible) {
            if (diasAbiertos.includes(i)) {
                casilla.classList.add("abierta");
            }
            estado.textContent = "DESCUBRIR";
        } else {
            estado.textContent = "BLOQUEADA";
            casilla.disabled = true;
        }

        casilla.appendChild(numero);
        casilla.appendChild(estado);

        casilla.addEventListener("click", () => {
            abrirSorpresa(i);
        });

        calendario.appendChild(casilla);
    }
}

function abrirSorpresa(dia) {
    const diaDisponible = obtenerDiaDisponible();

    if (dia > diaDisponible) {
        return;
    }

    const dato = sorpresas[dia - 1];
    tituloSorpresa.textContent = dato.titulo;
    contenidoSorpresa.innerHTML = "";

    if (dato.tipo === "foto") {
        const imagen = document.createElement("img");
        imagen.src = dato.contenido;
        imagen.alt = dato.titulo;
        contenidoSorpresa.appendChild(imagen);
    } else if (dato.tipo === "cancion") {
        const audio = document.createElement("audio");
        audio.src = dato.contenido;
        audio.controls = true;
        audio.preload = "metadata";
        audio.style.width = "100%";
        contenidoSorpresa.appendChild(audio);
        audio.load();
    } else if (dato.tipo === "video") {
        const video = document.createElement("video");
        video.src = dato.contenido;
        video.controls = true;
        video.preload = "metadata";
        video.style.width = "100%";
        video.style.borderRadius = "8px";
        contenidoSorpresa.appendChild(video);
    } else {
        const texto = document.createElement("p");
        texto.textContent = dato.contenido;
        texto.classList.add(dato.tipo === "boleto" ? "contenido-boleto" : "contenido-foto");
        contenidoSorpresa.appendChild(texto);
    }

    if (!diasAbiertos.includes(dia)) {
        diasAbiertos.push(dia);

        try {
            localStorage.setItem("diasAbiertos", JSON.stringify(diasAbiertos));
        } catch (error) {
            // La sorpresa sigue disponible aunque el navegador no permita guardar preferencias.
        }
    }

    crearCalendario();
    sorpresa.hidden = false;
    sorpresa.scrollIntoView({ behavior: "smooth", block: "center" });
}

botonCalendario.addEventListener("click", () => {
    seccionCalendario.hidden = false;
    crearCalendario();
    seccionCalendario.scrollIntoView({ behavior: "smooth", block: "start" });
});

cerrarSorpresa.addEventListener("click", () => {
    sorpresa.hidden = true;
});
