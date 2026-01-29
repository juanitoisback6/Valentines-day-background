document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('heart-container');
       
    const numberOfHearts = 60; 
     
    const heartEmojis = ['❤️', '💖', '💜', '🥰', '🤍', '🌹', '💘'];

    for (let i = 0; i < numberOfHearts; i++) {
        createHeart();
    }

    function createHeart() {
        // 1. Crear el Wrapper (Padre)
        const wrapper = document.createElement('div');
        wrapper.classList.add('heart-wrapper');
        
        // 2. Crear el Corazón (Hijo)
        const heart = document.createElement('div');
        heart.classList.add('heart');
        
        // Elegir emoji al azar
        heart.innerText = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        
        // --- CONFIGURACIÓN ALEATORIA ---

        // Posición horizontal (0% a 100% del ancho)
        wrapper.style.left = Math.random() * 100 + 'vw';
        
        // Tamaño variable (entre 20px y 50px)
        const size = Math.random() * 30 + 20; 
        heart.style.fontSize = size + 'px';

        // Velocidad de subida (entre 5s y 12s)
        const duration = Math.random() * 7 + 5;
        wrapper.style.animationDuration = duration + 's';

        // Retraso inicial (entre 0s y 5s) para que no salgan todos juntos
        const delay = Math.random() * 5;
        wrapper.style.animationDelay = delay + 's';

        // 3. Insertar en el DOM
        wrapper.appendChild(heart);
        container.appendChild(wrapper);
    }
});