document.addEventListener('DOMContentLoaded', function () {
    const sponsorCards = document.querySelector('.sponsor-cards');
    const dots = document.querySelectorAll('.dot');
    let currentIndex = 0;

    // Function to move the carousel
    function moveCarousel(index) {
        const groupWidth = sponsorCards.children[0].offsetWidth;
        sponsorCards.style.transform = `translateX(-${index * groupWidth}px)`;
        updateDots(index);
    }

    // Function to update active dot
    function updateDots(index) {
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }

    // Add click event listeners to dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentIndex = index;
            moveCarousel(currentIndex);
        });
    });

    // Optional: Auto-slide every 5 seconds
    setInterval(() => {
        currentIndex = (currentIndex + 1) % dots.length;
        moveCarousel(currentIndex);
    }, 5000);
});