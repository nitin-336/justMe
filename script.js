function createHeart(container, isTiny) {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.classList.add('heart');
    
    // Randomize properties
    const size = isTiny ? Math.random() * 10 + 5 : Math.random() * 20 + 10;
    const left = Math.random() * 100;
    const duration = Math.random() * 3 + 3;
    const opacity = Math.random() * 0.5 + 0.5;

    heart.style.left = `${left}%`;
    heart.style.fontSize = `${size}px`;
    heart.style.animationDuration = `${duration}s`;
    heart.style.opacity = opacity;
    heart.style.bottom = "-20px";

    // Pink hearts for background, Red for card
    if (!isTiny) {
        heart.style.color = Math.random() > 0.5 ? '#ffb3c1' : '#ff4d6d';
    } else {
        heart.style.color = '#c9184a';
    }

    container.appendChild(heart);

    // Remove heart after animation finishes
    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

// Generate Background Hearts
setInterval(() => {
    createHeart(document.getElementById('bgContainer'), false);
}, 300);

// Generate Tiny Card Hearts
setInterval(() => {
    createHeart(document.getElementById('cardHearts'), true);
}, 500);