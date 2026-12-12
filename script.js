
function revealMessage() {
    const sections = document.querySelectorAll('.hidden');

    sections.forEach((section, index) => {
        setTimeout(() => {
            section.classList.add('show');
        }, index * 450);
    });

    document.querySelector('#letter').scrollIntoView({
        behavior: 'smooth',
        block: 'center'
    });
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll('.hidden').forEach(section => {
    observer.observe(section);
});
