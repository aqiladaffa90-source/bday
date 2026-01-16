function openGift() {
  document.querySelector('.gift').style.display = 'none';
  document.getElementById('hint').style.display = 'none';
  document.getElementById('card').style.display = 'block';

  launchConfetti();
}

function launchConfetti() {
  for (let i = 0; i < 80; i++) {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti');

    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.backgroundColor =
      ['#ff6f91', '#ffc75f', '#845ec2', '#4d96ff'][Math.floor(Math.random() * 4)];

    confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
    confetti.style.width = confetti.style.height =
      Math.random() * 6 + 6 + 'px';

    document.body.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, 4000);
  }
}

function openMusic() {
  window.open("musik.html", "_blank");
}
