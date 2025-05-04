document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('announcement-modal');
    const closeBtn = document.getElementById('announcement-close');
    const tab = document.getElementById('announcement-tab');
    const expandBtn = document.getElementById('tab-expand');

    // Check if already closed
    const wasClosed = localStorage.getItem('announcementClosed');

    // Show modal or tab based on previous state
    if (!wasClosed) {
        modal.classList.add('active');
        tab.classList.add('hidden');
    } else {
        modal.classList.remove('active');
        tab.classList.remove('hidden');
        tab.classList.add('pulse');
    }

    // Close modal
    closeBtn.addEventListener('click', function() {
        modal.classList.remove('active');
        tab.classList.remove('hidden');
        tab.classList.add('pulse');
        localStorage.setItem('announcementClosed', 'true');
    });

    // Expand from tab
    expandBtn.addEventListener('click', function() {
        modal.classList.add('active');
        tab.classList.add('hidden');
        tab.classList.remove('pulse');
    });

    // Close when clicking outside (desktop only)
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.classList.remove('active');
            tab.classList.remove('hidden');
            tab.classList.add('pulse');
            localStorage.setItem('announcementClosed', 'true');
        }
    });
});