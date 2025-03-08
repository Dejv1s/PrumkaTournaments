// Update this in your script.js
document.addEventListener('DOMContentLoaded', () => {
    const scrollIndicator = document.querySelector('.scroll-indicator');

    if (scrollIndicator) {
        window.addEventListener('scroll', () => {
            // Calculate opacity based on scroll position
            const scrolled = window.scrollY;
            const maxScroll = 200; // Adjust this value to control fade distance

            if (scrolled > 0) {
                // Gradually decrease opacity based on scroll position
                const opacity = Math.max(0, 1 - (scrolled / maxScroll));
                scrollIndicator.style.opacity = opacity.toString();
            } else {
                scrollIndicator.style.opacity = '1';
            }
        });
    }
});