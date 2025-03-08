document.addEventListener('DOMContentLoaded', function () {
    const dropdowns = document.querySelectorAll('.dropdown');

    dropdowns.forEach((dropdown) => {
        const dropdownLink = dropdown.querySelector('a');

        dropdownLink.addEventListener('click', function (e) {
            e.preventDefault(); // Prevent default link behavior
            dropdown.classList.toggle('open'); // Toggle dropdown open/close
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', function (e) {
            if (!dropdown.contains(e.target)) {
                dropdown.classList.remove('open');
            }
        });

        // Allow links inside the dropdown to work
        const dropdownLinks = dropdown.querySelectorAll('.dropdown-content a');
        dropdownLinks.forEach((link) => {
            link.addEventListener('click', function (e) {
                e.stopPropagation(); // Prevent the click from bubbling up to the dropdown
                dropdown.classList.remove('open'); // Close the dropdown
                // Allow the link to proceed with its default behavior
            });
        });
    });
});

