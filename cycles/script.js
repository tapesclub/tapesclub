window.onload = function() {
    const logo = document.querySelector('.logo');
    const landing = document.querySelector('.landing');

    // Fade in logo
    logo.style.opacity = 1;

    // Background pan animation
    const keyframes = [
        { backgroundPositionX: '0px' },
        { backgroundPositionX: '-25px' }
    ];

    const options = {
        duration: 10000,
        easing: 'ease-out'
    };

    landing.animate(keyframes, options).onfinish = function() {
        // Set background position to final state
        landing.style.backgroundPositionX = '-25px';
    };

};