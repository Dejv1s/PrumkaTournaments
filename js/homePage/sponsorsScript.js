document.addEventListener('DOMContentLoaded', function () {
    const sponsorCards = document.querySelector('.sponsor-cards');
    const dots = document.querySelectorAll('.dot');
    let currentIndex = 0;
    let startX = 0;
    let isDragging = false;
    let translateX = 0;

    // Function to move the carousel
    function moveCarousel(index) {
        const groupWidth = sponsorCards.children[0].offsetWidth;
        translateX = -index * groupWidth;
        sponsorCards.style.transition = 'transform 0.3s ease';
        sponsorCards.style.transform = `translateX(${translateX}px)`;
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

    // Touch events for touch devices
    sponsorCards.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
        sponsorCards.style.transition = 'none'; // Disable smooth transition during drag
        sponsorCards.style.cursor = 'grabbing'; // Change cursor to grabbing
    });

    sponsorCards.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        const currentX = e.touches[0].clientX;
        const diff = startX - currentX;

        // Prevent vertical scrolling
        if (Math.abs(diff) > 10) {
            e.preventDefault();
        }

        // Move the carousel while dragging
        sponsorCards.style.transform = `translateX(${translateX - diff}px)`;
    });

    sponsorCards.addEventListener('touchend', (e) => {
        if (!isDragging) return;
        const endX = e.changedTouches[0].clientX;
        const diff = startX - endX;

        if (diff > 50 && currentIndex < dots.length - 1) {
            // Swipe left
            currentIndex++;
        } else if (diff < -50 && currentIndex > 0) {
            // Swipe right
            currentIndex--;
        }

        moveCarousel(currentIndex);
        isDragging = false;
        sponsorCards.style.cursor = 'grab'; // Reset cursor to grab
    });

    // Mouse events for desktop
    sponsorCards.addEventListener('mousedown', (e) => {
        startX = e.clientX;
        isDragging = true;
        sponsorCards.style.transition = 'none'; // Disable smooth transition during drag
        sponsorCards.style.cursor = 'grabbing'; // Change cursor to grabbing
    });

    sponsorCards.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        const currentX = e.clientX;
        const diff = startX - currentX;

        // Prevent text selection while dragging
        if (Math.abs(diff) > 10) {
            e.preventDefault();
        }

        // Move the carousel while dragging
        sponsorCards.style.transform = `translateX(${translateX - diff}px)`;
    });

    sponsorCards.addEventListener('mouseup', (e) => {
        if (!isDragging) return;
        const endX = e.clientX;
        const diff = startX - endX;

        if (diff > 50 && currentIndex < dots.length - 1) {
            // Swipe left
            currentIndex++;
        } else if (diff < -50 && currentIndex > 0) {
            // Swipe right
            currentIndex--;
        }

        moveCarousel(currentIndex);
        isDragging = false;
        sponsorCards.style.cursor = 'grab'; // Reset cursor to grab
    });

    // Optional: Auto-slide every 5 seconds
    setInterval(() => {
        currentIndex = (currentIndex + 1) % dots.length;
        moveCarousel(currentIndex);
    }, 10000);

    // Set initial cursor style
    sponsorCards.style.cursor = 'grab';
});