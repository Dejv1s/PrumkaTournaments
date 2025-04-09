document.addEventListener('DOMContentLoaded', function () {
    const sponsorCards = document.querySelector('.sponsor-cards');
    const groupTitles = document.querySelectorAll('.group-title');
    let currentIndex = 0;
    let startX = 0;
    let isDragging = false;
    let translateX = 0;
    let autoSlideInterval;
    const groupCount = sponsorCards.children.length;

    // Function to move the carousel
    function moveCarousel(index) {
        // Ensure index stays within bounds
        index = Math.max(0, Math.min(index, groupCount - 1));

        currentIndex = index;
        const groupWidth = sponsorCards.children[0].offsetWidth;
        translateX = -index * groupWidth;
        sponsorCards.style.transition = 'transform 0.3s ease';
        sponsorCards.style.transform = `translateX(${translateX}px)`;
        updateActiveTitle(index);
    }

    // Function to update active title
    function updateActiveTitle(index) {
        groupTitles.forEach((title, i) => {
            title.classList.toggle('active', i === index);
        });
    }

    // Add click event listeners to group titles
    groupTitles.forEach((title, index) => {
        title.addEventListener('click', () => {
            resetAutoSlide();
            moveCarousel(index);
        });
    });

    // Function to handle drag start
    function handleDragStart(clientX) {
        startX = clientX;
        isDragging = true;
        sponsorCards.style.transition = 'none';
        sponsorCards.style.cursor = 'grabbing';
        clearInterval(autoSlideInterval);
    }

    // Function to handle dragging
    function handleDragMove(clientX) {
        if (!isDragging) return;
        const currentX = clientX;
        const diff = startX - currentX;
        sponsorCards.style.transform = `translateX(${translateX - diff}px)`;
    }

    // Function to handle drag end
    function handleDragEnd(clientX) {
        if (!isDragging) return;
        const endX = clientX;
        const diff = startX - endX;
        let newIndex = currentIndex;

        if (diff > 50) { // Swipe left
            newIndex = Math.min(currentIndex + 1, groupCount - 1);
        } else if (diff < -50) { // Swipe right
            newIndex = Math.max(currentIndex - 1, 0);
        }

        moveCarousel(newIndex);
        isDragging = false;
        sponsorCards.style.cursor = 'grab';
        startAutoSlide();
    }

    // Function to reset and restart auto-slide
    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }

    // Function to start auto-slide
    function startAutoSlide() {
        autoSlideInterval = setInterval(() => {
            const nextIndex = (currentIndex + 1) % groupCount;
            moveCarousel(nextIndex);
        }, 5000);
    }

    // Touch events
    sponsorCards.addEventListener('touchstart', (e) => {
        handleDragStart(e.touches[0].clientX);
    });

    sponsorCards.addEventListener('touchmove', (e) => {
        handleDragMove(e.touches[0].clientX);
    });

    sponsorCards.addEventListener('touchend', (e) => {
        handleDragEnd(e.changedTouches[0].clientX);
    });

    // Mouse events
    sponsorCards.addEventListener('mousedown', (e) => {
        handleDragStart(e.clientX);
    });

    sponsorCards.addEventListener('mousemove', (e) => {
        handleDragMove(e.clientX);
    });

    sponsorCards.addEventListener('mouseup', (e) => {
        handleDragEnd(e.clientX);
    });

    sponsorCards.addEventListener('mouseleave', () => {
        if (isDragging) {
            isDragging = false;
            moveCarousel(currentIndex); // Return to current position
            startAutoSlide();
        }
    });

    // Prevent image drag
    const images = sponsorCards.querySelectorAll('img');
    images.forEach((img) => {
        img.addEventListener('dragstart', (e) => {
            e.preventDefault();
        });
    });

    // Initialize
    sponsorCards.style.cursor = 'grab';
    startAutoSlide();

    // Pause on hover
    const carouselContainer = document.querySelector('.sponsor-carousel');
    carouselContainer.addEventListener('mouseenter', () => {
        clearInterval(autoSlideInterval);
    });

    carouselContainer.addEventListener('mouseleave', () => {
        startAutoSlide();
    });

    // Set initial state
    moveCarousel(0);
});