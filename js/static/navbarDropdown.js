document.addEventListener('DOMContentLoaded', function () {
    const dropdowns = document.querySelectorAll('.dropdown');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    // Ensure elements exist before adding event listeners
    if (dropdowns) {
        dropdowns.forEach((dropdown) => {
            const dropdownLink = dropdown.querySelector('a');

            if (dropdownLink) {
                dropdownLink.addEventListener('click', function (e) {
                    e.preventDefault(); // Prevent default link behavior
                    dropdown.classList.toggle('open'); // Toggle dropdown open/close
                });
            }

            // Close dropdown when clicking outside
            document.addEventListener('click', function (e) {
                if (!dropdown.contains(e.target)) {
                    dropdown.classList.remove('open');
                }
            });

            // Allow links inside the dropdown to work
            const dropdownLinks = dropdown.querySelectorAll('.dropdown-content a');
            if (dropdownLinks) {
                dropdownLinks.forEach((link) => {
                    link.addEventListener('click', function (e) {
                        e.stopPropagation(); // Prevent the click from bubbling up to the dropdown
                        dropdown.classList.remove('open'); // Close the dropdown
                        // Allow the link to proceed with its default behavior
                    });
                });
            }
        });
    }

    // Toggle mobile navigation
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function () {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close mobile navigation when a link is clicked (except dropdown links)
        navLinks.querySelectorAll('a').forEach(link => {
            if (!link.closest('.dropdown')) { // Only close if the link is not inside a dropdown
                link.addEventListener('click', () => {
                    hamburger.classList.remove('active');
                    navLinks.classList.remove('active');
                });
            }
        });
    }
});