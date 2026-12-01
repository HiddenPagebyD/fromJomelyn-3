// ==========================================
// SET YOUR PASSWORD HERE (Case-insensitive)
// ==========================================
const SECRET_PASSWORD = "120208"; 

const passwordForm = document.getElementById("password-form");
const passwordInput = document.getElementById("password-input");
const lockScreen = document.getElementById("lock-screen");
const lockCard = document.querySelector(".lock-card");
const mainContent = document.getElementById("main-content");
const errorMsg = document.getElementById("error-msg");

const bgMusic = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");
const musicIcon = document.getElementById("music-icon");
const musicText = document.getElementById("music-text");

let isPlaying = false;

// Handle password submission
passwordForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const enteredPassword = passwordInput.value.trim().toLowerCase();

    if (enteredPassword === SECRET_PASSWORD.toLowerCase()) {
        unlockSite();
    } else {
        showError();
    }
});

function unlockSite() {
    // 1. Fade out lock screen
    lockScreen.classList.add("unlocked");

    // 2. Unblur the background letter and photos
    mainContent.classList.remove("blurred");

    // 3. Show the floating music button
    musicToggle.classList.remove("hidden");

    // 4. Play background music smoothly
    bgMusic.volume = 0.6;
    bgMusic.play().then(() => {
        isPlaying = true;
        updateMusicButton();
    }).catch((err) => {
        // Fallback if audio file isn't added yet
        console.log("Audio could not play automatically:", err);
        isPlaying = false;
        updateMusicButton();
    });
}

function showError() {
    errorMsg.classList.add("visible");
    lockCard.classList.remove("shake");
    
    // Trigger reflow to restart shake animation
    void lockCard.offsetWidth;
    lockCard.classList.add("shake");
    
    passwordInput.value = "";
    passwordInput.focus();
}

// Hide error message as soon as she starts typing again
passwordInput.addEventListener("input", () => {
    errorMsg.classList.remove("visible");
});

// Toggle Play/Pause for background music
musicToggle.addEventListener("click", () => {
    if (isPlaying) {
        bgMusic.pause();
        isPlaying = false;
    } else {
        bgMusic.play();
        isPlaying = true;
    }
    updateMusicButton();
});

function updateMusicButton() {
    if (isPlaying) {
        musicIcon.textContent = "❚❚";
        musicText.textContent = "Pause Music";
    } else {
        musicIcon.textContent = "▶";
        musicText.textContent = "Play Music";
    }
}