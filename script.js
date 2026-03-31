document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    const msg = document.getElementById("formMessage");

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            msg.innerText = "MESSAGE SENT INTO THE NEON VOID 🔥";
            msg.style.color = "#00ffff";
            form.reset();
            launchConfetti();
        });
    }
});

// Epic confetti explosion
function launchConfetti() {
    const colors = ['#00ffff', '#ff00cc', '#ffff00', '#00ff88'];
    for (let i = 0; i < 150; i++) {
        const c = document.createElement('div');
        c.style.position = 'fixed';
        c.style.left = Math.random() * 100 + 'vw';
        c.style.top = '-20px';
        c.style.fontSize = '25px';
        c.style.zIndex = '9999';
        c.style.pointerEvents = 'none';
        c.innerHTML = ['🚀','⚡','🔥','✨'][Math.floor(Math.random()*4)];
        document.body.appendChild(c);

        const duration = Math.random() * 3500 + 2500;
        c.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(${window.innerHeight + 200}px) rotate(${Math.random()*800}deg)`, opacity: 0 }
        ], { duration: duration, easing: 'cubic-bezier(0.22, 1, 0.24, 1)' });

        setTimeout(() => c.remove(), duration);
    }
}