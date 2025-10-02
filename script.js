// --- Birthday Target (?? ??? 9:50 ??? ?? ?????) ---
function getTargetTime() {
    let targetDate = new Date();
    // 0 = ???? ????/??? 12 ??? (12:00 AM)
    targetDate.setHours(0); 
    // 0 = 0 ????
    targetDate.setMinutes(0); 
    // Seconds and Milliseconds set to zero
    targetDate.setSeconds(0);
    targetDate.setMilliseconds(0);
    
    // ??????? ??? (current time) 12:00 AM ?? ??? ???? ??? ????,
    // ????? ??? ???? ??? 12 ??? ?? ??? ?? ??? ??? ?????? ?????
    if (targetDate.getTime() < new Date().getTime()) {
        targetDate.setDate(targetDate.getDate() + 1);
    }
    
    return targetDate.getTime();
}

const birthdayTarget = getTargetTime(); 

// --- DOM Elements ---
const introScreen = document.getElementById('introScreen');
const flipCard = document.getElementById('flipCard');
const postCountdown = document.getElementById('postCountdown');
const mainWish = document.getElementById('mainWish');
const subWish = document.getElementById('subWish');
const timerElement = document.getElementById('timer');
const cakeImage = document.getElementById('cakeImage');
const wishButton = document.getElementById('wishButton'); 

// --- Global Variables for Card Flipping ---
let currentPage = 1;
const totalPages = 4;
const cardPages = document.querySelector('.card-pages');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// --- 1. Countdown and Auto-Trigger Logic ---
function updateTimer() {
    const now = new Date().getTime();
    const distance = birthdayTarget - now;

    // Check if the target is reached (Timer is zero)
    if (distance < 0) {
        clearInterval(countdownInterval);
        triggerBirthdayWish();
        return;
    }

    // Calculate time remaining
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Display the result in the timer element
    document.getElementById('days').innerText = days.toString().padStart(2, '0');
    document.getElementById('hours').innerText = hours.toString().padStart(2, '0');
    document.getElementById('minutes').innerText = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').innerText = seconds.toString().padStart(2, '0');
}

// Start the countdown
const countdownInterval = setInterval(updateTimer, 1000);

// --- 2. Post Countdown Wish (The Trigger at 9:50 PM) ---
function triggerBirthdayWish() {
    // 1. Change Message
    mainWish.innerText = "?? HAPPY BIRTHDAY JALAL! ??";
    subWish.innerText = "The party has officially started!";
    timerElement.style.display = 'none';
    
    // 2. Show Cake and Button
    postCountdown.style.display = 'flex';

    // 3. Confetti Burst
    initialConfettiBurst();

    // 4. Start Header Animation (Glow)
    mainWish.style.animation = 'glow 1.5s infinite alternate';
}

// Initial Confetti Burst on Auto-Trigger and Cake Click
function initialConfettiBurst() {
    const container = document.querySelector('.confetti-container');
    for (let i = 0; i < 200; i++) { // Massive burst (200 pieces)
        const confetti = document.createElement('div');
        confetti.style.left = `${Math.random() * 100}vw`;
        confetti.style.top = `${-20 - Math.random() * 10}px`;
        confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
        confetti.style.animationDuration = `${Math.random() * 2 + 0.5}s`;
        container.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 4000); 
    }
}


// --- 3. Cake Cutting Logic (Click Event) ---
cakeImage.addEventListener('click', () => {
    // 1. Confetti Burst (?????)
    initialConfettiBurst(); 

    // 2. Show the final Wish Card button
    wishButton.style.display = 'block';
    
    // 3. Hide cake after clicking (optional)
    cakeImage.style.display = 'none';
});

// --- 4. Page Flipping Logic ---
wishButton.addEventListener('click', () => {
    // Switch from Intro Screen to Flip Card
    introScreen.style.display = 'none';
    flipCard.style.display = 'block';
    // Ensure the card starts at page 1
    updateCardDisplay();
});

function updateCardDisplay() {
    // Move the pages container
    const offset = (currentPage - 1) * 100;
    cardPages.style.transform = `translateX(-${offset}%)`;

    // Update navigation buttons visibility
    prevBtn.style.display = currentPage > 1 ? 'block' : 'none';
    nextBtn.style.display = currentPage < totalPages ? 'block' : 'none';
}

nextBtn.addEventListener('click', () => {
    if (currentPage < totalPages) {
        currentPage++;
        updateCardDisplay();
    }
});

prevBtn.addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        updateCardDisplay();
    }
});