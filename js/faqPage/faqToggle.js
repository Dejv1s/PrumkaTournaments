document.querySelectorAll('.faq-question').forEach(item => {
    item.addEventListener('click', event => {
        const faqCard = item.parentElement;
        faqCard.classList.toggle('active');
    });
});