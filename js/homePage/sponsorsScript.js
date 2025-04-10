document.addEventListener('DOMContentLoaded', function () {
    const sponsorCards = document.querySelector('.sponsor-cards');
    const groupTitles = document.querySelectorAll('.group-title');
    let currentIndex = 0;
    let startX = 0;
    let isDragging = false;
    let translateX = 0;
    let autoSlideTimeout;
    const groupCount = sponsorCards.children.length;
    let isTransitioning = false;
    let lastSlideTime = Date.now();
    let nextSlideTime = lastSlideTime + 5000;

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
        nextSlideTime = lastSlideTime + 5000;

        sponsorCards.addEventListener('transitionend', () => {
            isTransitioning = false;
            scheduleNextSlide();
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
            scheduleNextSlide();
        });
    });

    // Function to handle drag start
    function handleDragStart(clientX) {
        if (isTransitioning) return;

        startX = clientX;
        isDragging = true;
        sponsorCards.style.transition = 'none';
        sponsorCards.style.cursor = 'grabbing';
        clearTimeout(autoSlideTimeout);
    }

    function handleDragMove(clientX) {
        if (!isDragging || isTransitioning) return;
        const currentX = clientX;
        const diff = startX - currentX;
        sponsorCards.style.transform = `translateX(${translateX - diff}px)`;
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
        sponsorCards.style.cursor = 'grab';
    }

    function scheduleNextSlide() {
        if (isDragging || isTransitioning) return;

        clearTimeout(autoSlideTimeout);
        const now = Date.now();
        const timeUntilNextSlide = Math.max(0, nextSlideTime - now);

        autoSlideTimeout = setTimeout(() => {
            if (!isDragging && !isTransitioning) {
                const nextIndex = (currentIndex + 1) % groupCount;
                moveCarousel(nextIndex);
            }
        }, timeUntilNextSlide);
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
    moveCarousel(0);
    scheduleNextSlide();

    // Pause on hover
    const carouselContainer = document.querySelector('.sponsor-carousel');
    carouselContainer.addEventListener('mouseenter', () => {
        clearTimeout(autoSlideTimeout);
    });

    carouselContainer.addEventListener('mouseleave', () => {
        scheduleNextSlide();
    });
});