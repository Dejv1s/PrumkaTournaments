document.addEventListener('DOMContentLoaded', function () {
    const teamCards = document.querySelector('.team-cards');
    const groupTitles = document.querySelectorAll('.team-group-title');
    let currentIndex = 0;
    let startX = 0;
    let isDragging = false;
    let translateX = 0;
    let autoSlideTimeout;
    const groupCount = teamCards.children.length;
    let isTransitioning = false;
    let lastSlideTime = Date.now();
    let nextSlideTime = lastSlideTime + 5000;
    let isPageVisible = true;

    // Function to move the carousel
    function moveCarousel(index) {
        if (isTransitioning) return;

        isTransitioning = true;
        currentIndex = index;
        const groupWidth = teamCards.children[0].offsetWidth;
        translateX = -index * groupWidth;

        teamCards.style.transition = 'transform 0.3s ease';
        teamCards.style.transform = `translateX(${translateX}px)`;
        updateActiveTitle(index);

        lastSlideTime = Date.now();
        nextSlideTime = lastSlideTime + 5000;

        teamCards.addEventListener('transitionend', () => {
            isTransitioning = false;
            if (isPageVisible) {
                scheduleNextSlide();
            }
        }, { once: true });
    }

    function updateActiveTitle(index) {
        groupTitles.forEach((title, i) => {
            title.classList.toggle('active', i === index);
        });
    }

    // Add click event listeners to group titles
    groupTitles.forEach((title, index) => {
        title.addEventListener('click', () => {
            if (isTransitioning) return;
            clearTimeout(autoSlideTimeout);
            moveCarousel(index);
            if (isPageVisible) {
                scheduleNextSlide();
            }
        });
    });

    // Function to handle drag start
    function handleDragStart(clientX) {
        if (isTransitioning) return;

        startX = clientX;
        isDragging = true;
        teamCards.style.transition = 'none';
        teamCards.style.cursor = 'grabbing';
        clearTimeout(autoSlideTimeout);
    }

    function handleDragMove(clientX) {
        if (!isDragging || isTransitioning) return;
        const currentX = clientX;
        const diff = startX - currentX;
        teamCards.style.transform = `translateX(${translateX - diff}px)`;
    }

    function handleDragEnd(clientX) {
        if (!isDragging || isTransitioning) return;

        const endX = clientX;
        const diff = startX - endX;
        let newIndex = currentIndex;
        const threshold = 50;

        if (diff > threshold) { // Swipe left
            newIndex = (currentIndex + 1) % groupCount;
        } else if (diff < -threshold) { // Swipe right
            newIndex = (currentIndex - 1 + groupCount) % groupCount;
        }

        moveCarousel(newIndex);
        isDragging = false;
        teamCards.style.cursor = 'grab';
    }

    function scheduleNextSlide() {
        if (isDragging || isTransitioning || !isPageVisible) return;

        clearTimeout(autoSlideTimeout);
        const now = Date.now();
        const timeUntilNextSlide = Math.max(0, nextSlideTime - now);

        autoSlideTimeout = setTimeout(() => {
            if (!isDragging && !isTransitioning && isPageVisible) {
                const nextIndex = (currentIndex + 1) % groupCount;
                moveCarousel(nextIndex);
            }
        }, timeUntilNextSlide);
    }

    // Page Visibility API - Handle tab switching and page visibility
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            // Page is now hidden (user switched tabs or minimized window)
            isPageVisible = false;
            clearTimeout(autoSlideTimeout);
        } else {
            // Page is now visible again
            isPageVisible = true;
            // Reset the timer
            lastSlideTime = Date.now();
            nextSlideTime = lastSlideTime + 5000;
            // Schedule the next slide
            scheduleNextSlide();
        }
    });

    // Handle window blur/focus events as a fallback for older browsers
    window.addEventListener('blur', () => {
        isPageVisible = false;
        clearTimeout(autoSlideTimeout);
    });

    window.addEventListener('focus', () => {
        isPageVisible = true;
        lastSlideTime = Date.now();
        nextSlideTime = lastSlideTime + 5000;
        scheduleNextSlide();
    });

    // Touch events
    teamCards.addEventListener('touchstart', (e) => {
        handleDragStart(e.touches[0].clientX);
    }, { passive: true });

    teamCards.addEventListener('touchmove', (e) => {
        handleDragMove(e.touches[0].clientX);
    }, { passive: true });

    teamCards.addEventListener('touchend', (e) => {
        handleDragEnd(e.changedTouches[0].clientX);
    }, { passive: true });

    // Mouse events
    teamCards.addEventListener('mousedown', (e) => {
        handleDragStart(e.clientX);
    });

    teamCards.addEventListener('mousemove', (e) => {
        handleDragMove(e.clientX);
    });

    teamCards.addEventListener('mouseup', (e) => {
        handleDragEnd(e.clientX);
    });

    teamCards.addEventListener('mouseleave', () => {
        if (isDragging) {
            isDragging = false;
            moveCarousel(currentIndex);
        }
    });

    // Prevent image drag
    const images = teamCards.querySelectorAll('img');
    images.forEach((img) => {
        img.addEventListener('dragstart', (e) => {
            e.preventDefault();
        });
    });

    // Initialize
    teamCards.style.cursor = 'grab';
    moveCarousel(0);
    scheduleNextSlide();

    // Pause on hover
    const carouselContainer = document.querySelector('.team-carousel');
    carouselContainer.addEventListener('mouseenter', () => {
        clearTimeout(autoSlideTimeout);
    });

    carouselContainer.addEventListener('mouseleave', () => {
        if (isPageVisible) {
            scheduleNextSlide();
        }
    });

    // Handle page resize to ensure correct positioning
    window.addEventListener('resize', () => {
        // Recalculate position without animation
        teamCards.style.transition = 'none';
        const groupWidth = teamCards.children[0].offsetWidth;
        translateX = -currentIndex * groupWidth;
        teamCards.style.transform = `translateX(${translateX}px)`;

        // Re-enable transition after a short delay
        setTimeout(() => {
            teamCards.style.transition = 'transform 0.3s ease';
        }, 50);
    });
});