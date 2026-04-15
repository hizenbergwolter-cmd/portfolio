const cta = document.getElementById('cta-btn');
const colors = ['#ff007f', '#ff3131'];

cta.addEventListener('mouseover', () => {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    cta.style.borderColor = randomColor;
    cta.style.color = randomColor;
});

cta.addEventListener('mouseout', () => {
    cta.style.borderColor = '#ff3131';
    cta.style.color = '#ff3131';
});
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
});
const contactBtn = document.querySelector('.btn-touch');

contactBtn.addEventListener('click', function() {
    this.innerText = "> Message_Sent_Successfully";
    this.style.fontFamily = "monospace";
    this.style.backgroundColor = "#2ecc71";
});

document.querySelectorAll('section').forEach((el) => observer.observe(el));

console.log("Portfolio Loaded: Dark Mode Active.");