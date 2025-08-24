const audio = document.getElementById('audio');
const progressText = document.getElementById('progress');

let currentSongIndex = 0;

const songs = [
  { title: "Song 1", file: "songs/song1.mp3" },
  { title: "Song 2", file: "songs/song2.mp3" },
  { title: "Song 3", file: "songs/song3.mp3" }
];

// Load initial song
function loadSong(index) {
  currentSongIndex = index;
  audio.src = songs[index].file;
  audio.play();
}

// Toggle play/pause
function togglePlayPause() {
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
}

// Next song
function nextSong() {
  currentSongIndex = (currentSongIndex + 1) % songs.length;
  loadSong(currentSongIndex);
}

// Previous song
function prevSong() {
  currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
  loadSong(currentSongIndex);
}

// Volume control
function changeVolume(vol) {
  audio.volume = vol;
}

// Update progress
audio.addEventListener('timeupdate', () => {
  const progress = (audio.currentTime / audio.duration) * 100;
  progressText.textContent = `Progress: ${progress.toFixed(2)}%`;
});
