"use strict";

const photo = (time, caption, category) => ({
  src: `assets/photos/WhatsApp Image 2026-12-31 at ${time}.jpeg`,
  caption,
  category,
  date: `31 Dec · ${time}`,
});

const photos = [
  photo("13.29.39", "A little pose under the leaves", "The Beginning ✨"),
  photo("13.29.59", "Mirror moments", "The Beginning ✨"),
  photo("13.30.03", "A quick picture together", "The Beginning ✨"),
  photo("13.30.05", "Out for the evening", "Random Adventures 😂"),
  photo("13.30.06", "A night out together", "Random Adventures 😂"),
  photo("13.30.07", "Another mirror moment", "The Beginning ✨"),
  photo("13.30.08", "A candid little moment", "Random Adventures 😂"),
  photo("13.30.09", "A tiny sleepy moment", "Us Being Us 🫶"),
  photo("13.30.10", "One for the camera roll", "Random Adventures 😂"),
  photo("13.30.11", "The night out continues", "Random Adventures 😂"),
  photo("13.30.12", "Comfortable company", "Unforgettable Moments ❤️"),
  photo("13.30.13", "A sunny little portrait", "Unforgettable Moments ❤️"),
  photo("13.30.14", "One more night to remember", "Random Adventures 😂"),
  photo("13.30.15", "A quiet afternoon outdoors", "Unforgettable Moments ❤️"),
  photo("13.30.16", "Our illustrated version", "Us Being Us 🫶"),
  photo("13.30.17", "A small candid moment", "Unforgettable Moments ❤️"),
  photo("13.30.18", "Together under the leaves", "Unforgettable Moments ❤️"),
  photo("13.30.19", "One more, because it's cute", "Unforgettable Moments ❤️"),
  photo("13.30.20", "Getting ready for the photo", "The Beginning ✨"),
  photo("13.30.21", "Dinner for two", "Unforgettable Moments ❤️"),
  photo("13.30.22", "A favourite night-out look", "Random Adventures 😂"),
  photo("13.30.23", "A hug that says it all", "Unforgettable Moments ❤️"),
  photo("13.30.24", "Under the night sky", "Random Adventures 😂"),
  photo("13.30.25", "A pink-and-grey kind of night", "Random Adventures 😂"),
  photo("13.30.26", "A dressed-up little moment", "Us Being Us 🫶"),
  photo("13.30.27", "A day by the water", "Memories Worth Keeping Forever"),
  photo("13.30.28", "Same view, different moment", "Memories Worth Keeping Forever"),
  photo("13.30.29", "Just us and the horizon", "Memories Worth Keeping Forever"),
];

const letterParagraphs = [
  "You are one of the best mistake of my life and i have no regret on doing this mistake. Done many mistakes in life but approaching you was the best mistake i have done, and I don't want to rectify this mistake; just want this mistake to be a part of mine.",
  "You made the last month of 2026 the great one and I know you will make the rest the perfect one.",
  "Love you  ♾️ allluuuuuu",
  "From Gullluuuuu",
  "Happy New Year! ❤️",
];

const imageLayers = [...document.querySelectorAll(".slideshow-photo")];
const movieSection = document.querySelector("#movie-section");
const video = document.querySelector(".memory-video");
const letterSection = document.querySelector("#letter");
const finaleSection = document.querySelector("#finale");
const letterBody = document.querySelector("#letter-body");
const progress = document.querySelector(".film-progress");
const progressFill = progress.querySelector("span");
const musicTitle = document.querySelector("#music-title");
const musicFeedback = document.querySelector("#music-feedback");
const musicPlayButton = document.querySelector(".music-play");
const musicMuteButton = document.querySelector(".music-mute");
const audioTracks = {
  bougainvillea: document.querySelector("#track-bougainvillea"),
  ishq: document.querySelector("#track-ishq"),
};
const clipStatus = document.querySelector(".clip-status");
const playClipButton = document.querySelector(".clip-play");
const continueButton = document.querySelector(".continue-movie");

const songs = {
  bougainvillea: {
    title: "Bougainvillea · Achurjya Borpatra",
    path: "assets/audio/WhatsApp Audio 2026-12-31 at 14.42.09.mp3",
  },
  ishq: {
    title: "Ishq Hai · Mismatched Season 3",
    path: "assets/audio/Ishq Hai - Anurag Saikia (youtube).mp3",
  },
};
const slideDuration = 5600;
const videoIndex = Math.floor(photos.length / 2);
let currentIndex = 0;
let activeLayerIndex = -1;
let slideTimer;
let paused = false;
let movieHasPlayed = false;
let letterHasStarted = false;
let activeSongKey = "bougainvillea";
let musicMuted = false;
let audioPausedForClip = false;
let letterTransitionStarted = false;

function showPhoto(index) {
  currentIndex = index;
  const photo = photos[index];
  const layerIndex = activeLayerIndex === 0 ? 1 : 0;
  const layer = imageLayers[layerIndex];
  const previousLayer = imageLayers[activeLayerIndex];

  layer.classList.remove("is-active", "is-zooming");
  layer.onload = () => {
    if (previousLayer) previousLayer.classList.remove("is-active");
    layer.classList.add("is-active");
    requestAnimationFrame(() => layer.classList.add("is-zooming"));
  };
  layer.onerror = () => {
    layer.classList.remove("is-active", "is-zooming");
    document.querySelector(".film-title").textContent = "This memory could not be opened.";
    showMusicStatus(`Check that this photo is included: ${photo.src}`);
  };
  layer.src = photo.src;
  layer.alt = photo.caption;
  if (layer.complete && layer.naturalWidth > 0) layer.onload();
  activeLayerIndex = layerIndex;

  document.querySelector(".film-counter").textContent = `${String(index + 1).padStart(2, "0")} / ${photos.length}`;
  document.querySelector(".film-category").textContent = photo.category;
  document.querySelector(".film-title").textContent = photo.caption;
  document.querySelector(".film-date").textContent = photo.date;
  progress.setAttribute("aria-valuenow", String(index + 1));
  progressFill.style.width = `${((index + 1) / photos.length) * 100}%`;
  preloadPhoto(photos[(index + 1) % photos.length].src);
}

function preloadPhoto(src) {
  const next = new Image();
  next.src = src;
}

function scheduleNextPhoto() {
  window.clearTimeout(slideTimer);
  if (paused) return;
  slideTimer = window.setTimeout(advanceMovie, slideDuration);
}

function advanceMovie() {
  if (currentIndex + 1 === videoIndex && !movieHasPlayed) {
    playMiddleVideo();
    return;
  }
  if (currentIndex >= photos.length - 1) {
    revealLetter();
    return;
  }
  showPhoto(currentIndex + 1);
  scheduleNextPhoto();
}

function playMiddleVideo() {
  movieHasPlayed = true;
  window.clearTimeout(slideTimer);
  movieSection.hidden = false;
  movieSection.scrollIntoView({ behavior: "smooth", block: "center" });
  video.muted = true;
  video.currentTime = 0;
  video.play().then(() => {
    playClipButton.hidden = true;
    showClipStatus("The clip is playing quietly. Turn its sound on whenever you like.");
  }).catch(() => {
    playClipButton.hidden = false;
    showClipStatus("Tap the play button to watch the memory.");
  });
}

function continueAfterVideo() {
  video.pause();
  movieSection.hidden = true;
  resumeMusicAfterClip();
  if (currentIndex >= photos.length - 1) {
    revealLetter();
    return;
  }
  showPhoto(currentIndex + 1);
  document.querySelector(".slideshow-section").scrollIntoView({ behavior: "smooth", block: "start" });
  scheduleNextPhoto();
}

function revealLetter() {
  if (letterTransitionStarted) return;
  letterTransitionStarted = true;
  window.clearTimeout(slideTimer);
  video.pause();
  movieSection.hidden = true;
  const resumeForLetter = audioPausedForClip;
  audioPausedForClip = false;
  switchSong("ishq", resumeForLetter).finally(() => {
    letterSection.hidden = false;
    letterSection.scrollIntoView({ behavior: "smooth", block: "start" });
    startTypingLetter();
  });
}

function startTypingLetter() {
  if (letterHasStarted) return;
  letterHasStarted = true;
  const paragraphs = letterParagraphs.map(() => document.createElement("p"));
  letterBody.replaceChildren(...paragraphs);
  letterBody.setAttribute("aria-label", letterParagraphs.join(" "));
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    paragraphs.forEach((paragraph, index) => { paragraph.textContent = letterParagraphs[index]; });
    finaleSection.hidden = false;
    return;
  }
  let paragraphIndex = 0;
  let characterIndex = 0;
  function typeCharacter() {
    const text = letterParagraphs[paragraphIndex];
    paragraphs[paragraphIndex].textContent = text.slice(0, characterIndex + 1);
    characterIndex += 1;
    if (characterIndex >= text.length) {
      paragraphIndex += 1;
      characterIndex = 0;
      if (paragraphIndex === paragraphs.length) {
        finaleSection.hidden = false;
        return;
      }
    }
    window.setTimeout(typeCharacter, 15);
  }
  typeCharacter();
}

function showMusicStatus(message) {
  musicFeedback.textContent = message;
}

function showClipStatus(message) {
  clipStatus.textContent = message;
}

function updateMusicControls() {
  const playing = !audioTracks[activeSongKey].paused;
  musicPlayButton.textContent = playing ? "Pause" : "Play";
  musicPlayButton.setAttribute("aria-label", playing ? "Pause music" : "Play music");
  musicMuteButton.textContent = musicMuted ? "Unmute" : "Mute";
  musicMuteButton.setAttribute("aria-pressed", String(musicMuted));
}

function updateActiveSong(songKey) {
  activeSongKey = songKey;
  musicTitle.textContent = songs[songKey].title;
}

function showTrackError(songKey) {
  showMusicStatus(`Add your audio file at ${songs[songKey].path} to play this song.`);
  updateMusicControls();
}

function playCurrentTrack(preserveVolume = false) {
  if (!video.muted && !video.paused) {
    showMusicStatus("Mute the memory clip before playing music to avoid overlapping audio.");
    return Promise.resolve();
  }
  const track = audioTracks[activeSongKey];
  track.muted = musicMuted;
  if (!preserveVolume) track.volume = 0.38;
  return track.play().then(() => {
    showMusicStatus(`Playing ${songs[activeSongKey].title}.`);
    updateMusicControls();
  }).catch(() => {
    showTrackError(activeSongKey);
  });
}

function fadeTrackTo(track, volume, duration) {
  if (musicMuted) return Promise.resolve();
  const initialVolume = track.volume;
  const steps = 8;
  const stepDuration = duration / steps;
  return new Promise((resolve) => {
    let step = 0;
    const timer = window.setInterval(() => {
      step += 1;
      const nextVolume = initialVolume + ((volume - initialVolume) * step) / steps;
      track.volume = nextVolume;
      if (step === steps) {
        window.clearInterval(timer);
        resolve();
      }
    }, stepDuration);
  });
}

async function switchSong(songKey, resumeAfterClip = false) {
  const previousTrack = audioTracks[activeSongKey];
  const nextTrack = audioTracks[songKey];
  const wasPlaying = !previousTrack.paused || resumeAfterClip;
  showMusicStatus(`Switching to ${songs[songKey].title}…`);
  if (!previousTrack.paused && !musicMuted) await fadeTrackTo(previousTrack, 0, 500);
  previousTrack.pause();
  updateActiveSong(songKey);
  nextTrack.currentTime = 0;
  nextTrack.muted = musicMuted;
  nextTrack.volume = musicMuted ? 0.38 : 0;
  if (wasPlaying) {
    await playCurrentTrack(true);
    if (!nextTrack.paused && !musicMuted) await fadeTrackTo(nextTrack, 0.38, 700);
  } else {
    nextTrack.volume = 0.38;
    showMusicStatus(`Tap Play to start ${songs[songKey].title}. File: ${songs[songKey].path}`);
  }
  updateMusicControls();
}

function resumeMusicAfterClip() {
  if (!audioPausedForClip) return;
  audioPausedForClip = false;
  playCurrentTrack();
}

document.querySelector(".slideshow-toggle").addEventListener("click", (event) => {
  paused = !paused;
  const button = event.currentTarget;
  button.setAttribute("aria-pressed", String(paused));
  button.innerHTML = paused ? '<span aria-hidden="true">▶</span> Play' : '<span aria-hidden="true">Ⅱ</span> Pause';
  if (paused) window.clearTimeout(slideTimer);
  else scheduleNextPhoto();
});

document.querySelector(".show-letter").addEventListener("click", revealLetter);
document.querySelector(".next-slide").addEventListener("click", () => {
  window.clearTimeout(slideTimer);
  advanceMovie();
});
continueButton.addEventListener("click", continueAfterVideo);
playClipButton.addEventListener("click", () => {
  video.play().then(() => {
    playClipButton.hidden = true;
    showClipStatus("The clip is playing quietly. Turn its sound on whenever you like.");
  }).catch(() => showClipStatus("This browser could not play the supplied video."));
});

document.querySelector(".sound-toggle").addEventListener("click", (event) => {
  video.muted = !video.muted;
  event.currentTarget.setAttribute("aria-pressed", String(!video.muted));
  event.currentTarget.textContent = video.muted ? "Turn the clip sound on ♫" : "Mute the clip ♫";
  if (!video.muted) {
    video.volume = 0.7;
    if (!audioTracks[activeSongKey].paused) {
      audioTracks[activeSongKey].pause();
      audioPausedForClip = true;
    }
  } else {
    resumeMusicAfterClip();
  }
});

document.querySelectorAll(".finale-answer").forEach((button) => {
  button.addEventListener("click", () => {
    const message = document.querySelector(".finale-message");
    message.textContent = "I knew you'd say yes. Happy New Year, you idiot! ❤️";
    message.classList.remove("is-visible");
    requestAnimationFrame(() => message.classList.add("is-visible"));
    for (let index = 0; index < 20; index += 1) {
      const heart = document.createElement("span");
      heart.className = "finale-confetti";
      heart.textContent = index % 2 ? "✦" : "♡";
      heart.style.setProperty("--x", `${Math.random() * 320 - 160}px`);
      heart.style.setProperty("--y", `${Math.random() * -220 - 30}px`);
      finaleSection.append(heart);
      window.setTimeout(() => heart.remove(), 1300);
    }
  });
});

video.addEventListener("ended", continueAfterVideo);
video.addEventListener("error", () => {
  playClipButton.hidden = false;
  showClipStatus("The video could not be loaded. Check that assets/photos/memory-movie.mp4 is included.");
});

musicPlayButton.addEventListener("click", () => {
  const track = audioTracks[activeSongKey];
  if (!track.paused) {
    track.pause();
    audioPausedForClip = false;
    showMusicStatus("Music paused.");
  } else {
    audioPausedForClip = false;
    playCurrentTrack();
  }
});

musicMuteButton.addEventListener("click", () => {
  musicMuted = !musicMuted;
  Object.values(audioTracks).forEach((track) => { track.muted = musicMuted; });
  updateMusicControls();
  showMusicStatus(musicMuted ? "Music muted." : `Volume restored for ${songs[activeSongKey].title}.`);
});

Object.entries(audioTracks).forEach(([songKey, track]) => {
  track.addEventListener("error", () => {
    if (songKey === activeSongKey) showTrackError(songKey);
  });
  track.addEventListener("play", updateMusicControls);
  track.addEventListener("pause", updateMusicControls);
});

showPhoto(0);
scheduleNextPhoto();
playCurrentTrack();
