// Floating Hearts
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random()*3 + 3)+'s';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
}
setInterval(createHeart, 300);

// Countdown Trigger on specific date
const targetDate = new Date('October 27, 2025 00:00:00').getTime();
const now = new Date().getTime();

// Check if we are less than 1 minute before midnight
if (targetDate - now <= 60000 && targetDate - now > 0) {
    const overlay = document.getElementById('countdownOverlay');
    const mainContent = document.getElementById('mainContent');
    const timerEl = document.getElementById('timer');

    overlay.style.display = 'flex';
    mainContent.style.display = 'none';

    let remaining = Math.floor((targetDate - now) / 1000);

    const countdown = setInterval(() => {
        remaining--;
        timerEl.innerHTML = remaining;
        if (remaining <= 0) {
            clearInterval(countdown);
            overlay.style.display = 'none';
            mainContent.style.display = 'block';
        }
    }, 1000);
}
