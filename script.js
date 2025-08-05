// Configuration de l'effet étoiles
const STAR_CONFIG = {
    numberOfStars: 7,
    defaultStarSymbol: '⭐',
    className: 'star-effect',
    starAttribute: 'start'
};

// Function to create the star container
function createStarsContainer(button) {
    const container = document.createElement('div');
    container.className = 'stars-container';
    
// Get the star symbol from the attribute or use the default
    const starSymbol = button.getAttribute(STAR_CONFIG.starAttribute) || STAR_CONFIG.defaultStarSymbol;
    
// Create the individual stars
    for (let i = 0; i < STAR_CONFIG.numberOfStars; i++) {
        const star = document.createElement('span');
        star.className = 'star';
        star.textContent = starSymbol;
        container.appendChild(star);
    }
    
    return container;
}

// Function to initialize the effect on a button
function initializeStarEffect(button) {
    // Check if the button already has the effect (avoid duplicates)
    if (button.querySelector('.stars-container')) {
        return;
    }

    // Check if the button already has the effect (avoid duplicates)
    const starsContainer = createStarsContainer(button);
    button.appendChild(starsContainer);
}

// Function to initialize all buttons with the specified class
function initializeAllStarEffects() {
    const buttonsWithStarEffect = document.querySelectorAll(`.${STAR_CONFIG.className}`);
    
    buttonsWithStarEffect.forEach(button => {
        initializeStarEffect(button);
    });
}

// Function to add the effect to a new button
function addStarEffectToButton(button) {
    if (!button.classList.contains(STAR_CONFIG.className)) {
        button.classList.add(STAR_CONFIG.className);
    }
    initializeStarEffect(button);
}

// Initialization on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeAllStarEffects();
});