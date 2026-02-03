const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const message = document.getElementById('message');

function moveNoBtn() {
  const card = document.querySelector('.card');
  const cardRect = card.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const maxX = cardRect.width - btnRect.width;
  const maxY = cardRect.height - btnRect.height;

  const newX = Math.random() * maxX;
  const newY = Math.random() * maxY;

  noBtn.style.position = 'absolute';
  noBtn.style.left = `${newX}px`;
  noBtn.style.top = `${newY}px`;
}

noBtn.addEventListener('mouseenter', moveNoBtn);
noBtn.addEventListener('touchstart', moveNoBtn);
noBtn.addEventListener('click', moveNoBtn);

yesBtn.addEventListener('click', () => {
  message.textContent = 'Yay! I love you! 💕';
  message.style.color = '#ff4d8d';

  // Add confetti effect
  const confetti = document.createElement('div');
  confetti.className = 'confetti';
  document.body.appendChild(confetti);

  for (let i = 0; i < 50; i++) {
    const span = document.createElement('span');
    span.textContent = ['💖', '💗', '💘', '💝', '💞'][Math.floor(Math.random() * 5)];
    span.style.left = Math.random() * 100 + 'vw';
    span.style.animationDelay = Math.random() * 2 + 's';
    confetti.appendChild(span);
  }

  setTimeout(() => {
    confetti.remove();
  }, 3000);
});