/* ============================================================
   Page transition
   ============================================================ */
function goNext() {
    var landing  = document.getElementById('landing');
    var lovePage = document.getElementById('lovePage');

    landing.classList.add('fade-out');

    setTimeout(function () {
        landing.hidden = true;
        lovePage.removeAttribute('hidden');

        // Force reflow so the CSS transition fires
        void lovePage.offsetHeight;
        lovePage.classList.add('visible');

        typeMessage();
        initNoButton();
    }, 600);
}

/* ============================================================
   Typewriter
   ============================================================ */
var text = "From the moment you came into my life, everything changed in the softest and most beautiful way 💫. You didn't just become someone I talk to every day — you became my peace 🕊️, my happiness 😊, and the person my heart naturally runs to ❤️. You make ordinary days feel special without even trying, and somehow your smile has this magic that can fix a bad day instantly 🥺💖. I love how you care, how you laugh 😂, how you exist in your own beautiful way 🌸. You've become my safe place 🏡, my comfort 🤗, and the person I want to share every little moment with — the good, the chaotic, and even the boring ones ✨.\n\nI find myself wanting to protect your heart 💗, to see you win 🏆, to see you smile 😊, and to remind you every day how amazing you truly are 🌹. You are my princess 👑, not just because I call you that, but because of how precious you are to me and how deeply I cherish you 💕. And I know you always say words are just words… but I promise I want my actions to prove every single one of these words true every day 💯❤️. I don't want to imagine a future where you're not part of it, because loving you feels right, easy, and real 💞.";

var i = 0;
var typingTimer = null;

function typeMessage() {
    i = 0; // reset every time
    var el = document.getElementById('message');
    el.innerHTML = '';
    clearTimeout(typingTimer);
    nextChar();
}

function nextChar() {
    var el = document.getElementById('message');
    if (i < text.length) {
        // Handle newlines
        if (text[i] === '\n') {
            el.innerHTML += '<br><br>';
        } else {
            el.innerHTML += text.charAt(i);
        }
        i++;
        typingTimer = setTimeout(nextChar, 35);
    }
}

/* ============================================================
   YES button
   ============================================================ */
function showLove() {
    var yesBtn   = document.getElementById('yesBtn');
    var noBtn    = document.getElementById('noBtn');
    var response = document.getElementById('response');

    yesBtn.disabled = true;
    noBtn.style.display = 'none';

    response.textContent = 'I love you forever 💖';
    response.classList.add('show');

    launchConfetti();
}

/* ============================================================
   Runaway No button
   ============================================================ */
function initNoButton() {
    var noBtn = document.getElementById('noBtn');
    if (!noBtn) return;

    // Make it position:absolute inside btn-group's parent card
    noBtn.style.position = 'fixed';

    // Place initially near YES button
    var yesRect = document.getElementById('yesBtn').getBoundingClientRect();
    noBtn.style.left = (yesRect.right + 16) + 'px';
    noBtn.style.top  = yesRect.top + 'px';

    noBtn.addEventListener('mouseenter', runAway);
    noBtn.addEventListener('touchstart', runAway, { passive: true });
}

function runAway() {
    var noBtn = document.getElementById('noBtn');
    var btnW  = noBtn.offsetWidth;
    var btnH  = noBtn.offsetHeight;

    var maxX  = window.innerWidth  - btnW  - 16;
    var maxY  = window.innerHeight - btnH  - 16;

    var newX  = Math.random() * maxX;
    var newY  = Math.random() * maxY;

    noBtn.style.transition = 'left 0.25s ease, top 0.25s ease';
    noBtn.style.left = newX + 'px';
    noBtn.style.top  = newY + 'px';
}

/* ============================================================
   Confetti burst
   ============================================================ */
var CONFETTI_COLORS = ['#AB274F', '#F2BDCD', '#FFE4E1', '#CC8899', '#ff6b6b', '#ffd93d', '#fff'];
var CONFETTI_EMOJIS = ['💗', '💕', '❤️', '💖', '✨', '🌸', '💓'];

function launchConfetti() {
    var container = document.getElementById('confettiContainer');
    var total     = 80;

    for (var c = 0; c < total; c++) {
        (function (delay) {
            setTimeout(function () {
                var piece = document.createElement('span');
                var useEmoji = Math.random() < 0.35;

                if (useEmoji) {
                    piece.textContent = CONFETTI_EMOJIS[Math.floor(Math.random() * CONFETTI_EMOJIS.length)];
                    piece.style.fontSize = (Math.random() * 14 + 12) + 'px';
                    piece.style.background = 'transparent';
                    piece.style.borderRadius = '0';
                    piece.style.width = 'auto';
                    piece.style.height = 'auto';
                } else {
                    piece.style.background = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
                    piece.style.width  = (Math.random() * 8 + 6) + 'px';
                    piece.style.height = (Math.random() * 8 + 6) + 'px';
                    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
                }

                piece.classList.add('confetti-piece');
                piece.style.left = (Math.random() * 100) + 'vw';
                piece.style.animationDuration = (Math.random() * 2 + 2) + 's';
                piece.style.animationDelay = '0s';

                container.appendChild(piece);

                // Clean up after animation
                setTimeout(function () {
                    if (piece.parentNode) piece.parentNode.removeChild(piece);
                }, 4500);
            }, delay);
        }(c * 30));
    }
}
