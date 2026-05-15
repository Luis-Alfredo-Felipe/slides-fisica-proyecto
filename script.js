document.addEventListener("DOMContentLoaded", () => {
    
    const videoArray = [
        "video1.mp4", "video2.mp4", "video3.mp4", "video4.mp4", "video5.mp4",
        "video6.mp4", "video7.mp4", "video8.mp4", "video9.mp4", "video10.mp4"
    ];
    
    // NUEVO: Paleta de colores vivos extraída de tu diseño
    const badgeColors = [
        "#00D2FF", // 1. Cyan
        "#FF3B30", // 2. Rojo
        "#FFCC00", // 3. Amarillo
        "#AF52DE", // 4. Magenta/Morado
        "#34C759", // 5. Verde brillante
        "#FF9500", // 6. Naranja
        "#00D2FF", // 7. Cyan repite
        "#FF3B30", // 8. Rojo repite
        "#FFCC00", // 9. Amarillo repite
        "#AF52DE"  // 10. Magenta repite
    ];

    let currentIndex = 0;

    const landingScreen = document.getElementById('landing-screen');
    const startBtn = document.getElementById('start-btn');
    const mainPresentation = document.getElementById('main-presentation');
    const videoPlayer = document.getElementById('project-video');
    const finalAction = document.getElementById('final-action');
    
    // NUEVO: Instancia del contador
    const slideCounter = document.getElementById('slide-counter');

    startBtn.addEventListener('click', () => {
        landingScreen.style.opacity = '0';
        setTimeout(() => {
            landingScreen.style.display = 'none';
            mainPresentation.style.display = 'flex';
            
            // Mostrar el contador
            slideCounter.classList.remove('badge-hidden'); 
            
            playCurrentVideo();
        }, 800);
    });

    function playCurrentVideo() {
        videoPlayer.src = videoArray[currentIndex];
        videoPlayer.play();

        // NUEVO: Actualizar el número y el color del contador
        slideCounter.textContent = currentIndex + 1;
        slideCounter.style.backgroundColor = badgeColors[currentIndex];
        
        // Añadir una pequeña animación de rebote al cambiar
        slideCounter.classList.add('bounce-anim');
        setTimeout(() => {
            slideCounter.classList.remove('bounce-anim');
        }, 200); // Quita la clase rápido para que se vea el "latido"

        if (currentIndex === 9) {
            finalAction.style.display = 'block';
        }
    }

    videoPlayer.addEventListener('ended', () => {
        currentIndex++;
        if (currentIndex < videoArray.length) {
            playCurrentVideo();
        } else {
            console.log("Secuencia finalizada.");
        }
    });
});