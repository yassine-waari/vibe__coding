document.addEventListener("DOMContentLoaded", () => {
  // Elements
  const playButton = document.getElementById("play-button");
  const prevButton = document.getElementById("previous-button");
  const nextButton = document.getElementById("next-button");
  const progressBar = document.getElementById("progress-bar");
  const progress = document.getElementById("progress");
  const currentTimeEl = document.getElementById("current-time");
  const totalTimeEl = document.getElementById("total-time");
  const albumCover = document.getElementById("album-cover");
  const songTitle = document.getElementById("song-title");
  const artistName = document.getElementById("artist-name");
  const trackCards = document.querySelectorAll(".track-card");

  // 🎧 Playlist (Deezer 30s previews)
  const playlist = [
    {
      title: "Levitating",
      artist: "Dua Lipa",
      src: "https://cdns-preview-4.dzcdn.net/stream/c-4c5a0b54b26a601e1f14312df1c6923e-8.mp3",
      cover: "https://cdn-images.dzcdn.net/images/cover/3c5cd0eb919ff9a7767b8ac7acc89e40/1900x1900-000000-80-0-0.jpg",
    },
    {
      title: "Stay",
      artist: "The Kid LAROI, Justin Bieber",
      src: "https://cdns-preview-9.dzcdn.net/stream/c-9d3ed57b6e0a015c470a02e89c3f4011-6.mp3",
      cover: "https://images.genius.com/cd085ac3e3266b1d7af750c367855fda.1000x1000x1.png",
    },
    {
      title: "Good 4 U",
      artist: "Olivia Rodrigo",
      src: "https://cdns-preview-2.dzcdn.net/stream/c-2079a4686a9fa52e21b55675b49e5f65-8.mp3",
      cover: "https://upload.wikimedia.org/wikipedia/en/3/3e/Olivia_Rodrigo_-_Good_4_U.png",
    },
    {
      title: "Save Your Tears",
      artist: "The Weeknd",
      src: "https://cdns-preview-c.dzcdn.net/stream/c-c302dc4aa5a390a502ea038aab1270ec-4.mp3",
      cover: "https://cdn-images.dzcdn.net/images/cover/f520bf0be2e3cfc476824e75d20a164a/1900x1900-000000-80-0-0.jpg",
    },
    {
      title: "Kiss Me More",
      artist: "Doja Cat ft. SZA",
      src: "https://cdns-preview-7.dzcdn.net/stream/c-76b6cf09a39886c508ed89f33ebd89e4-5.mp3",
      cover: "https://upload.wikimedia.org/wikipedia/en/b/b1/Doja_Cat_-_Kiss_Me_More.png",
    },
  ];

  let currentIndex = 0;
  const audio = new Audio();
  let isPlaying = false;

  // ✅ Load current song
  function loadSong(index) {
    const song = playlist[index];
    songTitle.textContent = song.title;
    artistName.textContent = song.artist;
    albumCover.src = song.cover;

    // 👉 Correct placement: use the 'index' argument here
    audio.src = song.src;

    updateActiveTrack(index);
  }

  // 🔹 Highlight active track
  function updateActiveTrack(index) {
    trackCards.forEach((card, i) => {
      card.style.border = i === index ? "2px solid var(--primary)" : "none";
      card.style.boxShadow =
        i === index
          ? "0 0 20px rgba(138,43,226,0.5)"
          : "0 5px 15px rgba(0, 0, 0, 0.2)";
    });
  }

  // ▶ / ⏸ Toggle Play
  function togglePlay() {
    if (isPlaying) {
      audio.pause();
      playButton.textContent = "▶";
    } else {
      audio.play();
      playButton.textContent = "⏸";
    }
    isPlaying = !isPlaying;
  }

  // ⏩ Next / ⏮ Previous
  function nextSong() {
    currentIndex = (currentIndex + 1) % playlist.length;
    loadSong(currentIndex);
    audio.play();
    isPlaying = true;
    playButton.textContent = "⏸";
  }

  function prevSong() {
    currentIndex = (currentIndex - 1 + playlist.length) % playlist.length;
    loadSong(currentIndex);
    audio.play();
    isPlaying = true;
    playButton.textContent = "⏸";
  }

  // 🕓 Progress & Time
  function updateProgress() {
    const { currentTime, duration } = audio;
    if (!duration) return;

    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;

    currentTimeEl.textContent = formatTime(currentTime);
    totalTimeEl.textContent = isNaN(duration) ? "0:00" : formatTime(duration);
  }

  function formatTime(sec) {
    const minutes = Math.floor(sec / 60);
    const seconds = Math.floor(sec % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
  }

  function setProgress(e) {
    const width = progressBar.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    audio.currentTime = (clickX / width) * duration;
  }

  // 🎵 Clickable Track Cards
  trackCards.forEach((card, index) => {
    card.addEventListener("click", () => {
      currentIndex = index;
      loadSong(currentIndex);
      audio.play();
      isPlaying = true;
      playButton.textContent = "⏸";
    });
  });

  // 🎧 Event Listeners
  playButton.addEventListener("click", togglePlay);
  nextButton.addEventListener("click", nextSong);
  prevButton.addEventListener("click", prevSong);
  audio.addEventListener("timeupdate", updateProgress);
  progressBar.addEventListener("click", setProgress);
  audio.addEventListener("ended", nextSong);

  // Initialize
  loadSong(currentIndex);
});
