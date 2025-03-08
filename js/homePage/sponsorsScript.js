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

    // Function to handle drag start
    function handleDragStart(clientX) {
        startX = clientX;
        isDragging = true;
        sponsorCards.style.transition = 'none'; // Disable smooth transition during drag
        sponsorCards.style.cursor = 'grabbing'; // Change cursor to grabbing
    }

    // Function to handle dragging
    function handleDragMove(clientX) {
        if (!isDragging) return;
        const currentX = clientX;
        const diff = startX - currentX;

        // Move the carousel while dragging
        sponsorCards.style.transform = `translateX(${translateX - diff}px)`;
    }

    // Function to handle drag end
    function handleDragEnd(clientX) {
        if (!isDragging) return;
        const endX = clientX;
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
    }

    // Touch events for touch devices
    sponsorCards.addEventListener('touchstart', (e) => {
        handleDragStart(e.touches[0].clientX);
    });

    sponsorCards.addEventListener('touchmove', (e) => {
        handleDragMove(e.touches[0].clientX);
    });

    sponsorCards.addEventListener('touchend', (e) => {
        handleDragEnd(e.changedTouches[0].clientX);
    });

    // Mouse events for desktop
    sponsorCards.addEventListener('mousedown', (e) => {
        handleDragStart(e.clientX);
    });

    sponsorCards.addEventListener('mousemove', (e) => {
        handleDragMove(e.clientX);
    });

    sponsorCards.addEventListener('mouseup', (e) => {
        handleDragEnd(e.clientX);
    });

    // Prevent image drag and text selection
    const images = sponsorCards.querySelectorAll('img');
    images.forEach((img) => {
        img.addEventListener('dragstart', (e) => {
            e.preventDefault();
        });
    });

    // Optional: Auto-slide every 5 seconds
    setInterval(() => {
        currentIndex = (currentIndex + 1) % dots.length;
        moveCarousel(currentIndex);
    }, 5000);

    // Set initial cursor style
    sponsorCards.style.cursor = 'grab';
});