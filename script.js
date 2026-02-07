// --- 1. CONFIGURATION ---
// Date: March 27, 2025 (Month is 0-indexed, so March is 2)
const startDate = new Date(2025, 2, 27); 


// --- 2. TAB SWITCHING LOGIC ---
// --- TAB SWITCHING LOGIC (SMART VERSION) ---
function openTab(tabName) {
    // 1. Hide all tab contents
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => {
        content.classList.remove('active-tab');
    });

    // 2. Remove 'active' highlight from ALL buttons
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => {
        btn.classList.remove('active');
    });

    // 3. Show the specific tab content you clicked
    const selectedTab = document.getElementById(tabName);
    if (selectedTab) {
        selectedTab.classList.add('active-tab');
    }

    // 4. Highlight the button you clicked (The Smart Part)
    // This looks for the button that has the matching onclick="openTab('...')"
    const activeBtn = document.querySelector(`button[onclick="openTab('${tabName}')"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
}


// --- 3. TIMER LOGIC ---
function updateTimer() {
    const now = new Date();
    const diff = now - startDate;
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    // Only update if the element exists (prevents errors)
    const timerElement = document.getElementById("time-count");
    if (timerElement) {
        timerElement.innerText = `${days}d ${hours}h ${minutes}m ${seconds}s`;
    }
}
setInterval(updateTimer, 1000);
updateTimer(); // Run immediately on load


// --- 4. SURPRISE & RUNAWAY BUTTON LOGIC ---
const surpriseBtn = document.getElementById('surpriseBtn');
const loveModal = document.getElementById('loveModal');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const hiddenMessage = document.getElementById('hiddenMessage');

// A. Open the Modal
if (surpriseBtn) {
    surpriseBtn.addEventListener('click', () => {
        loveModal.classList.remove('hidden');
    });
}

// B. The "Yes" Button Logic
// B. The "Yes" Button Logic
if (yesBtn) {
    yesBtn.addEventListener('click', () => {
        loveModal.classList.add('hidden');          // Close the question box
        hiddenMessage.classList.remove('hidden');   // Show "I Love You" text
        document.getElementById('kissGif').classList.remove('hidden'); // SHOW THE GIF!
        surpriseBtn.style.display = 'none';         // Hide the original button
        createHearts();                             // Rain hearts!
    });
}

// C. The "No" Button Runaway Logic (Phone Optimized)
function moveButton() {
    // We subtract 50px extra so it doesn't hit the very edge of the phone screen
    const maxWidth = window.innerWidth - noBtn.offsetWidth - 50;
    const maxHeight = window.innerHeight - noBtn.offsetHeight - 50;

    // Generate random number within safe limits
    const randomX = Math.max(10, Math.random() * maxWidth);
    const randomY = Math.max(10, Math.random() * maxHeight);

    noBtn.style.position = 'fixed'; // Allows it to fly out of the modal
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
}

// Add listeners for both Mouse (PC) and Touch (Phone)
if (noBtn) {
    noBtn.addEventListener('mouseover', moveButton); // For PC mouse hover
    noBtn.addEventListener('touchstart', moveButton); // For Phone finger tap
    noBtn.addEventListener('click', moveButton);      // Backup
}


// --- 5. FALLING HEARTS ANIMATION ---
function createHearts() {
    for(let i = 0; i < 30; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = '-50px';
        heart.style.fontSize = Math.random() * 20 + 20 + 'px';
        heart.style.zIndex = '5000'; // On top of everything
        heart.style.transition = 'transform 3s linear, opacity 3s';
        document.body.appendChild(heart);

        // Animate falling
        setTimeout(() => {
            heart.style.transform = `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`;
            heart.style.opacity = '0';
        }, 50);

        // Clean up
        setTimeout(() => {
            heart.remove();
        }, 3000);
    }
}
/* --- MOTIVATION BUTTON LOGIC --- */
const motivationBtn = document.getElementById('motivationBtn');
const motivationDisplay = document.getElementById('motivationDisplay');

// You can add more messages to this list!
const loveQuotes = [
    "You are capable of amazing things.",
    "Your smile is my favorite thing in the world.",
    "Don't forget how strong you are.",
    "I believe in you, always.",
    "You make the world a brighter place.",
    "Take a deep breath. You got this.",
    "I am so proud of the woman you are becoming.",
    "You are loved more than you know.",
    "Keep shining, my princess.",
    "Every day with you is a gift.",
    "I love you",
    "Te amo",
    "You're the most beautiful girl I've ever laid my eyes on.",
    "Its illegal to be that gorgeous",
    "I'm soo soo very proud of you princess",
    "I see you blushing and smiling"
    
];

if (motivationBtn) {
    motivationBtn.addEventListener('click', () => {
        // Pick a random number
        const randomIndex = Math.floor(Math.random() * loveQuotes.length);
        // Show the message
        motivationDisplay.innerText = loveQuotes[randomIndex];
        // Add a little animation reset
        motivationDisplay.style.animation = 'none';
        motivationDisplay.offsetHeight; /* trigger reflow */
        motivationDisplay.style.animation = 'fadeIn 0.5s ease';
    });
}
/* --- DRAG TO OPEN LOGIC --- */
const dragHeart = document.getElementById('dragHeart');
const envelopeWrapper = document.querySelector('.envelope-wrapper');
let startY = 0;

if (dragHeart) {
    // 1. Start Dragging
    const startDrag = (e) => {
        // Detect if touch (phone) or mouse (pc)
        startY = e.touches ? e.touches[0].clientY : e.clientY;
        dragHeart.style.transition = 'none'; // Follow finger instantly
    };

    // 2. While Dragging
    const onDrag = (e) => {
        if (!startY) return; // Stop if we aren't clicking
        
        const currentY = e.touches ? e.touches[0].clientY : e.clientY;
        const diff = currentY - startY;

        // Allow dragging down between 0px and 100px
        if (diff > 0 && diff < 100) {
            dragHeart.style.transform = `translateY(${diff}px)`;
        }

        // If dragged more than 60px... OPEN IT!
        if (diff > 60) {
            envelopeWrapper.classList.add('open');
            endDrag(); // Clean up
        }
    };

    // 3. Stop Dragging
    const endDrag = () => {
        startY = 0;
        // If it didn't open, snap back to top
        if (!envelopeWrapper.classList.contains('open')) {
            dragHeart.style.transition = 'transform 0.3s ease';
            dragHeart.style.transform = 'translateY(0px)';
        }
    };

    // Add Listeners for Phone (Touch)
    dragHeart.addEventListener('touchstart', startDrag);
    document.addEventListener('touchmove', onDrag);
    document.addEventListener('touchend', endDrag);

    // Add Listeners for PC (Mouse)
    dragHeart.addEventListener('mousedown', startDrag);
    document.addEventListener('mousemove', onDrag);
    document.addEventListener('mouseup', endDrag);
}

/* --- INTRO OVERLAY LOGIC --- */
const startBtn = document.getElementById('startBtn');
const introOverlay = document.getElementById('intro-overlay');

if (startBtn && introOverlay) {
    startBtn.addEventListener('click', () => {
        // 1. Add the class that fades it out
        introOverlay.classList.add('fade-out');
        
        // 2. Optional: If you add background music later, play it here!
        // document.getElementById('bgMusic').play();
    });
}

/* --- MOUSE TRAIL EFFECT --- */
document.addEventListener("mousemove", function(e) {
    createTrail(e.clientX, e.clientY);
});

// For mobile touch
document.addEventListener("touchmove", function(e) {
    createTrail(e.touches[0].clientX, e.touches[0].clientY);
});

function createTrail(x, y) {
    const trail = document.createElement("div");
    trail.className = "trail";
    document.body.appendChild(trail);

    trail.style.left = x + "px";
    trail.style.top = y + "px";
    
    // Randomize movement slightly
    const randomX = (Math.random() - 0.5) * 20;
    const randomY = (Math.random() - 0.5) * 20;
    
    trail.style.setProperty('--x', `${randomX}px`);
    trail.style.setProperty('--y', `${randomY}px`);

    setTimeout(() => {
        trail.remove();
    }, 1000);
}

/* --- CATCH THE HEARTS GAME (With Lose Option) --- */
const canvas = document.getElementById('gameCanvas');
const ctx = canvas ? canvas.getContext('2d') : null;

// FIX: Keeping the correct variable name from before
const gameStartBtn = document.getElementById('startGameBtn'); 
const scoreBoard = document.getElementById('scoreBoard');

let gameRunning = false;
let score = 0;
let lives = 5; // <--- NEW: You get 5 chances!
let hearts = [];
let player = { x: 135, y: 340, width: 50, height: 50, emoji: "🧸" };
let animationId;

// 1. The "Heart" Object
class Heart {
    constructor() {
        this.x = Math.random() * (canvas.width - 30);
        this.y = -30;
        this.speed = Math.random() * 2 + 1.5; 
        this.emoji = Math.random() > 0.9 ? "💌" : "❤️"; 
    }
    update() {
        this.y += this.speed;
    }
    draw() {
        ctx.font = "30px Arial";
        ctx.fillText(this.emoji, this.x, this.y);
    }
}

// 2. The Game Loop
function updateGame() {
    if (!gameRunning) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw Player
    ctx.font = "50px Arial";
    ctx.fillText(player.emoji, player.x, player.y + 40);

    // Draw Stats (Score & Lives)
    scoreBoard.innerText = `Score: ${score} | Lives: ${lives} ❤️`;

    // Spawn Hearts
    if (Math.random() < 0.02) hearts.push(new Heart());

    // Update & Draw Hearts
    for (let i = 0; i < hearts.length; i++) {
        hearts[i].update();
        hearts[i].draw();

        // CHECK: Did bear catch heart?
        if (
            hearts[i].y > player.y &&
            hearts[i].y < player.y + 50 &&
            hearts[i].x > player.x - 20 &&
            hearts[i].x < player.x + 50
        ) {
            score++;
            hearts.splice(i, 1);
            i--;

            // WIN CONDITION (20 points)
            if (score === 20) {
                endGame(true);
            }
        } 
        // CHECK: Did heart fall off screen? (LOSE LIFE)
        else if (hearts[i].y > canvas.height) {
            lives--; // Lose a life
            hearts.splice(i, 1);
            i--;

            // LOSE CONDITION
            if (lives <= 0) {
                endGame(false);
            }
        }
    }

    animationId = requestAnimationFrame(updateGame);
}

// 3. Start Button Logic
if (gameStartBtn) {
    gameStartBtn.addEventListener('click', () => {
        if (!gameRunning) {
            score = 0;
            lives = 5; // Reset lives
            hearts = [];
            scoreBoard.innerText = "Score: 0 | Lives: 5 ❤️";
            gameRunning = true;
            gameStartBtn.innerText = "Running...";
            gameStartBtn.disabled = true;
            updateGame();
        }
    });
}

// 4. End Game Logic (Win or Lose)
function endGame(win) {
    gameRunning = false;
    cancelAnimationFrame(animationId);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    ctx.font = "20px Arial";
    
    if (win) {
        ctx.fillStyle = "#d32f2f"; // Red for love
        ctx.fillText("YOU WON MY HEART!", 40, 180);
        ctx.fillText("I Love You! ❤️", 80, 220);
        gameStartBtn.innerText = "Play Again ❤️";
    } else {
        ctx.fillStyle = "#555"; // Grey for sadness
        ctx.fillText("YOU MISSED TOO MANY BABE", 20, 180);
        ctx.fillText("Don't lose my heart! 💔", 90, 220);
        gameStartBtn.innerText = "Try Again 🥺";
    }
    gameStartBtn.disabled = false;
}

// 5. Controls
if (canvas) {
    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const root = document.documentElement;
        let mouseX = e.clientX - rect.left - root.scrollLeft;
        if (mouseX > 0 && mouseX < canvas.width - 50) {
            player.x = mouseX;
        }
    });

    canvas.addEventListener('touchmove', (e) => {
        e.preventDefault();
        const rect = canvas.getBoundingClientRect();
        let touchX = e.touches[0].clientX - rect.left;
        if (touchX > 0 && touchX < canvas.width - 50) {
            player.x = touchX;
        }
    }, { passive: false });
}
// Add this to the bottom of script.js
const reasonItems = document.querySelectorAll('#reasons li');

const revealReasons = () => {
    reasonItems.forEach(item => {
        const itemTop = item.getBoundingClientRect().top;
        if (itemTop < window.innerHeight - 50) {
            item.classList.add('reveal');
        }
    });
};

window.addEventListener('scroll', revealReasons);
// Run once on load in case some are already on screen
revealReasons();