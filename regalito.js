document.getElementById('yesButton').addEventListener('click', function() {
    // Ocultar los botones
    document.querySelector('.buttons').classList.add('hidden');
    
    // Ocultar el mensaje original
    document.querySelector('.message').classList.add('hidden');
    
    // Mostrar el mensaje de respuesta
    const responseMessage = document.getElementById('responseMessage');
    responseMessage.innerText = 'Te amo mucho mi San Valentín.';
    responseMessage.classList.remove('hidden');
    
    // Crear corazones animados que caen
    createFallingHearts();
});

document.getElementById('noButton').addEventListener('click', function() {
    this.style.position = 'fixed';
    this.style.top = Math.random() * (window.innerHeight - this.offsetHeight) + 'px';
    this.style.left = Math.random() * (window.innerWidth - this.offsetWidth) + 'px';
    this.style.zIndex = '999';
});

function createFallingHearts() {
    const hearts = ['❤️', '💕', '💖', '💗'];
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerText = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * window.innerWidth + 'px';
            heart.style.top = '-50px';
            heart.style.fontSize = '2em';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '1000';
            
            document.body.appendChild(heart);
            
            let top = -50;
            const interval = setInterval(() => {
                top += 5;
                heart.style.top = top + 'px';
                heart.style.opacity = 1 - (top / window.innerHeight);
                
                if (top > window.innerHeight) {
                    clearInterval(interval);
                    heart.remove();
                }
            }, 20);
        }, i * 100);
    }
}