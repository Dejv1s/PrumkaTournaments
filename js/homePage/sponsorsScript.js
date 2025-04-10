document.addEventListener('DOMContentLoaded', function () {
    const sponsorCards = document.querySelector('.sponsor-cards');
    const groupTitles = document.querySelectorAll('.group-title');
    let currentIndex = 0;
    let startX = 0;
    let isDragging = false;
    let translateX = 0;
    let autoSlideInterval;
    const groupCount = sponsorCards.children.length;
    let isTransitioning = false;
    let lastSlideTime = Date.now();
    let dragStartTime = 0;

    // Function to move the carousel
    function moveCarousel(index) {
        if (isTransitioning) return;

        isTransitioning = true;
        currentIndex = index;
        const groupWidth = sponsorCards.children[0].offsetWidth;
        translateX = -index * groupWidth;

        sponsorCards.style.transition = 'transform 0.3s ease';
        sponsorCards.style.transform = `translateX(${translateX}px)`;
        updateActiveTitle(index);

        lastSlideTime = Date.now();

        sponsorCards.addEventListener('transitionend', () => {
            isTransitioning = false;
        }, { once: true });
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
            if (isTransitioning) return;
            resetAutoSlide();
            moveCarousel(index);
        });
    });

    // Function to handle drag start
    function handleDragStart(clientX) {
        if (isTransitioning) return;

        startX = clientX;
        isDragging = true;
        dragStartTime = Date.now();
        sponsorCards.style.transition = 'none';
        sponsorCards.style.cursor = 'grabbing';
        clearInterval(autoSlideInterval);
    }

    // Function to handle dragging
    function handleDragMove(clientX) {
        if (!isDragging || isTransitioning) return;
        const currentX = clientX;
        const diff = startX - currentX;
        sponsorCards.style.transform = `translateX(${translateX - diff}px)`;
    }

    // Function to handle drag end
    function handleDragEnd(clientX) {
        if (!isDragging || isTransitioning) return;

        const endX = clientX;
        const diff = startX - endX;
        const dragDuration = Date.now() - dragStartTime;
        const velocity = diff / dragDuration;

        let newIndex = currentIndex;
        const threshold = Math.max(50, sponsorCards.offsetWidth * 0.1); // Dynamic threshold

        if (diff > threshold || velocity > 0.3) { // Swipe left
            newIndex = (currentIndex + 1) % groupCount;
        } else if (diff < -threshold || velocity < -0.3) { // Swipe right
            newIndex = (currentIndex - 1 + groupCount) % groupCount;
        }

        moveCarousel(newIndex);
        isDragging = false;
        sponsorCards.style.cursor = 'grab';
        resetAutoSlide();
    }

    // Function to reset and restart auto-slide
    function resetAutoSlide() {
        clearInterval(autoSlideInterval);

        // Calculate time remaining until next slide should happen
        const timeSinceLastSlide = Date.now() - lastSlideTime;
        const timeRemaining = Math.max(0, 5000 - timeSinceLastSlide);

        // Start a fresh interval after the remaining time
        setTimeout(() => {
            startAutoSlide();
        }, timeRemaining);
    }

    // Function to start auto-slide
    function startAutoSlide() {
        // Clear any existing interval first
        clearInterval(autoSlideInterval);

        // Move to next slide immediately
        const nextIndex = (currentIndex + 1) % groupCount;
        moveCarousel(nextIndex);

        // Then set regular interval
        autoSlideInterval = setInterval(() => {
            if (!isTransitioning && !isDragging) {
                const nextIndex = (currentIndex + 1) % groupCount;
                moveCarousel(nextIndex);
            }
        }, 5000);
    }

    // Touch events
    sponsorCards.addEventListener('touchstart', (e) => {
        handleDragStart(e.touches[0].clientX);
    }, { passive: true });

    sponsorCards.addEventListener('touchmove', (e) => {
        handleDragMove(e.touches[0].clientX);
    }, { passive: true });

    sponsorCards.addEventListener('touchend', (e) => {
        handleDragEnd(e.changedTouches[0].clientX);
    }, { passive: true });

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
            moveCarousel(currentIndex);
            resetAutoSlide();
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
        resetAutoSlide();
    });

    // Set initial state
    moveCarousel(0);
});