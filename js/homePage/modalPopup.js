document.addEventListener('DOMContentLoaded', function() {
    const modal   = document.getElementById('announcement-modal');
    const overlay = document.getElementById('announcement-overlay');
    const closeBtn = document.getElementById('announcement-close');
    const tab      = document.getElementById('announcement-tab');
    const expandBtn = document.getElementById('tab-expand');

    function openModal() {
        modal.classList.add('active');
        if (overlay) overlay.classList.add('active');
        tab.classList.add('hidden');
        tab.classList.remove('pulse');
    }

    function closeModal(remember) {
        modal.classList.remove('active');
        if (overlay) overlay.classList.remove('active');
        tab.classList.remove('hidden');
        tab.classList.add('pulse');
        if (remember) localStorage.setItem('announcementClosed', 'true');
    }

    // Show modal or tab based on previous state
    const wasClosed = localStorage.getItem('announcementClosed');
    if (!wasClosed) {
        openModal();
    } else {
        tab.classList.remove('hidden');
        tab.classList.add('pulse');
    }

    // Close button
    closeBtn.addEventListener('click', function() {
        closeModal(true);
    });

    // Expand from tab
    expandBtn.addEventListener('click', function() {
        openModal();
    });

    // Close when clicking overlay
    if (overlay) {
        overlay.addEventListener('click', function() {
            closeModal(true);
        });
    }
});