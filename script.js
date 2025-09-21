const video = document.getElementById('video');
const playPauseBtn = document.getElementById('playPauseBtn');
const muteBtn = document.getElementById('muteBtn');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const progressBar = document.getElementById('progressBar');
const currentTime = document.getElementById('currentTime');
const duration = document.getElementById('duration');
const overlay = document.getElementById('videoOverlay');
const backButton = document.getElementById('backButton'); // ✅ new

// 🔁 Show play/pause overlay transition
function showOverlay(icon) {
    overlay.textContent = icon;
    overlay.classList.add('show');
    setTimeout(() => {
        overlay.classList.remove('show');
    }, 400);
}

// 🕒 Format seconds to MM:SS
function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${min}:${sec}`;
}

// ▶️ / ⏸️ Toggle
playPauseBtn.addEventListener('click', () => {
    if (video.paused) {
        video.play();
        playPauseBtn.textContent = '⏸️';
        showOverlay('▶️');
        backButton.style.display = 'none'; // hide back button
    } else {
        video.pause();
        playPauseBtn.textContent = '▶️';
        showOverlay('⏸️');
        backButton.style.display = 'block'; // show back button
    }
});

// 🔇 Mute toggle
muteBtn.addEventListener('click', () => {
    video.muted = !video.muted;
    muteBtn.textContent = video.muted ? '🔇' : '🔊';
});

// ⛶ Fullscreen toggle
fullscreenBtn.addEventListener('click', () => {
    const player = document.querySelector('.player');
    if (!document.fullscreenElement) {
        player.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
});

// ⏱️ Update progress
video.addEventListener('timeupdate', () => {
    progressBar.value = video.currentTime;
    currentTime.textContent = formatTime(video.currentTime);
});

// ⏱️ Set progress bar max on load
video.addEventListener('loadedmetadata', () => {
    progressBar.max = video.duration;
    duration.textContent = formatTime(video.duration);
});

// ⏩ Seek by dragging progress bar
progressBar.addEventListener('input', () => {
    video.currentTime = progressBar.value;
});

// ⌨️ Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    switch (e.key) {
        case ' ':
            e.preventDefault();
            playPauseBtn.click();
            break;
        case 'ArrowRight':
            video.currentTime = Math.min(video.duration, video.currentTime + 5);
            showOverlay('⏩');
            break;
        case 'ArrowLeft':
            video.currentTime = Math.max(0, video.currentTime - 5);
            showOverlay('⏪');
            break;
    }
});