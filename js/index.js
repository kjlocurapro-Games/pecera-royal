document.addEventListener('DOMContentLoaded', () => {
    const ruleta = document.getElementById('ruleta');
    const textOverlay = document.getElementById('text-overlay');
    const modos = document.querySelectorAll('.modo-juego');
    const btnSeleccionar = document.getElementById('btn-seleccionar');
    const modoSeleccionadoTexto = document.getElementById('modo-seleccionado');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const spin = document.getElementById('spin')

    // Estado: 0 = 1 JUGADOR, 1 = COMING SOON (90deg), 2 = 2 JUGADORES (180deg), 3 = COMING SOON (270deg)
    let modoIndex = 0; 
    let anguloActual = 0; // Rotación en grados
    const pasoAngulo = 90; // Cada modo es un paso de 90 grados

    // Define los datos de cada modo
    const modosData = [
        { index: 0, text: '2 JUGADORES', mode: '2players', url: '../page/game1.html', available: true },
       
        { index: 1, text: 'COMING SOON', mode: 'soon1', url: '#', available: false },
        { index: 2, text: '1 JUGADOR', mode: '1player', url: 'juego-1-jugador.html', available: true },
        { index: 3, text: 'COMING SOON', mode: 'soon2', url: '#', available: false }
    ];

    // Función principal para girar y actualizar la UI
    const girarARuleta = (newIndex) => {
        // Aseguramos que el índice se mantenga entre 0 y 3
        modoIndex = (newIndex + modosData.length) % modosData.length;
        
        // El ángulo de rotación (Negativo para rotación en sentido horario)
        // Queremos que el modo seleccionado (índice) se alinee al centro (0 grados)
        anguloActual = - (modoIndex * pasoAngulo) + 90;
        
        // Aplica el giro al contenedor de la ruleta y al texto
        ruleta.style.transform = `rotate(${anguloActual}deg)`;
        textOverlay.style.transform = `rotate(${anguloActual}deg)`;

        // Actualizar el estado y el botón
        const currentMode = modosData[modoIndex];
        
        modoSeleccionadoTexto.textContent = `Modo actual: ${currentMode.text}`;

        if (currentMode.available) {
            btnSeleccionar.disabled = false;
            btnSeleccionar.textContent = 'SELECCIONAR';
        } else {
            btnSeleccionar.disabled = true;
            btnSeleccionar.textContent = 'PRONTO...';
        }
    }

    // --- MANEJO DE EVENTOS ---

    // 1. Botones de navegación
    prevBtn.addEventListener('click', () => {
        girarARuleta(modoIndex - 1);
    });

    nextBtn.addEventListener('click', () => {
        girarARuleta(modoIndex + 1);
    });

    // 2. Botón de selección / Tecla ENTER
    const seleccionarModo = () => {
        const currentMode = modosData[modoIndex];
        if (currentMode.available) {
            // Redirige a la página
            window.location.href = currentMode.url;
        } else {
            // Podrías añadir un efecto de vibración o sonido aquí
            console.log("Modo no disponible.");
        }
    }

    btnSeleccionar.addEventListener('click', seleccionarModo);
    
    // Permite seleccionar con la tecla ENTER
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            seleccionarModo();
            setTimeout(()=>{
                spin.load()
            },20)
        }
        // O usar las flechas para navegar
        if (e.key === 'ArrowLeft') {
             girarARuleta(modoIndex - 1);
             spin.play();
              setTimeout(()=>{
                spin.load()
            },20)
        }
         if (e.key === 'ArrowRight') {
             girarARuleta(modoIndex + 1);
             spin.play();
        }
    });
    
    // Inicialización al cargar la página
    girarARuleta(modoIndex);
});

function spawnBubble() {
    const bubble = document.createElement("div");
    bubble.classList.add("bubble");

    // Posición horizontal aleatoria
    bubble.style.left = Math.random() * (document.body.clientWidth - 10) + "px";

    // Duración de la animación entre 3 y 7 segundos
    const duration = 3 + Math.random() * 4;
    bubble.style.animationDuration = duration + "s";

    // Añadir la burbuja al contenedor principal
    document.body.appendChild(bubble);

    // Eliminar la burbuja cuando termine su animación
    setTimeout(() => {
        if (bubble.parentNode) bubble.parentNode.removeChild(bubble);
    }, duration * 1000);
}

setInterval(spawnBubble, 100 + Math.random() * 500);