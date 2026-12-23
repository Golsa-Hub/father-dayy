
// ===== Scroll reveal =====
const revealItems = document.querySelectorAll(
  '.memory, .lesson-card, .letter-paper, .song-card, .album-item, .album-heading'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

revealItems.forEach(item => {
  item.classList.add('reveal');
  observer.observe(item);
});

// ===== Album lightbox =====
const albumItems = document.querySelectorAll('.album-item');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const closeButton = document.querySelector('.lightbox-close');

albumItems.forEach(item => {
  item.addEventListener('click', () => {
    const image = item.querySelector('img');

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;

    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
});

function closeLightbox() {
  lightbox.classList.remove('active');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

closeButton.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', event => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeLightbox();
  }
});

// ===== Only one song plays at a time =====
const audioPlayers = document.querySelectorAll('audio');

audioPlayers.forEach(player => {
  player.addEventListener('play', () => {
    audioPlayers.forEach(otherPlayer => {
      if (otherPlayer !== player) {
        otherPlayer.pause();
      }
    });
  });
});

// ===== Welcome =====
console.log('Our Little Universe — Made with love for Babayi ♡');


// ===== KISS MAKER 💋 =====

const kissButton = document.getElementById('kissButton');
const kissCount = document.getElementById('kissCount');
const kissFeedback = document.getElementById('kissFeedback');

let totalKisses = 0;

kissButton.addEventListener('click', () => {
  totalKisses++;
  kissCount.textContent = totalKisses;

  kissFeedback.textContent = 'یه عالمه ماچ برای بابایی! 💋';

  const emojis = ['💋', '😘', '💕', '❤️', '💗', '🥰'];

  const rect = kissButton.getBoundingClientRect();

  for (let i = 0; i < 14; i++) {
    const kiss = document.createElement('span');

    kiss.className = 'flying-kiss';
    kiss.textContent = emojis[
      Math.floor(Math.random() * emojis.length)
    ];

    kiss.style.left = (
      rect.left + rect.width / 2
    ) + 'px';

    kiss.style.top = (
      rect.top + rect.height / 2
    ) + 'px';

    kiss.style.setProperty(
      '--move-x',
      (Math.random() * 300 - 150) + 'px'
    );

    document.body.appendChild(kiss);

    kiss.addEventListener('animationend', () => kiss.remove());
  }
});

// ===== DAD ENERGY CHARGER ❤️ =====

const chargeButton = document.getElementById('chargeButton');
const chargeFeedback = document.getElementById('chargeFeedback');

chargeButton.addEventListener('click', () => {
  chargeFeedback.textContent =
    'بابایی با موفقیت ۱۰۰٪ شارژ شد! 🔋❤️';

  const rect = chargeButton.getBoundingClientRect();

  for (let i = 0; i < 12; i++) {
    const heart = document.createElement('span');

    heart.className = 'heart-burst';
    heart.textContent = ['❤️', '💛', '💖', '✨'][
      Math.floor(Math.random() * 4)
    ];

    heart.style.left = (rect.left + rect.width / 2) + 'px';
    heart.style.top = (rect.top + rect.height / 2) + 'px';

    heart.style.setProperty(
      '--move-x',
      (Math.random() * 260 - 130) + 'px'
    );

    document.body.appendChild(heart);

    heart.addEventListener('animationend', () => heart.remove());
  }
});

// ===== SECRET MESSAGE 💌 =====

const secretButton = document.getElementById('secretButton');
const secretMessage = document.getElementById('secretMessage');

let secretOpened = false;

secretButton.addEventListener('click', () => {
  if (!secretOpened) {
    secretMessage.textContent =
      'بابایی، حتی اگه هزار بار دیگه هم به دنیا بیام، باز دلم می‌خواد دختر تو باشم. ❤️';

    secretButton.textContent = 'باز شد! ♡';
    secretOpened = true;
  } else {
    secretMessage.textContent =
      'این پیام کوچولو همیشه مخصوص خودته! 💌';
  }
});


// ===== RANDOM SURPRISE ✨ =====

const surpriseButton = document.getElementById('surpriseButton');
const surpriseToast = document.getElementById('surpriseToast');

const dadMessages = [
  'بابایی، تو یکی از قشنگ‌ترین اتفاق‌های زندگی منی. ❤️',
  'یادت نره یه دختر داری که خیلی بهت افتخار می‌کنه!',
  'ممنون که همیشه امن‌ترین جای دنیای من بودی. 🥹',
  'قهرمان من، روزت همیشه قشنگ!',
  'این سایت فقط یه بهونه بود که دوباره بگم دوستت دارم. 💗',
  'بابایی، لبخندت برای من از هر جایزه‌ای باارزش‌تره.'
];

surpriseButton.addEventListener('click', () => {
  const message = dadMessages[
    Math.floor(Math.random() * dadMessages.length)
  ];

  surpriseToast.textContent = message;
  surpriseToast.classList.add('show');

  setTimeout(() => {
    surpriseToast.classList.remove('show');
  }, 3500);
});
