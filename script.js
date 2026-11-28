/* =========================================================
   NADIYA BIRTHDAY — INTERACTIONS & MEDIA CONTROLLER
   ========================================================= */
"use strict";

const birthdayMessages = [
  "you deserve every beautiful thing life has to offer.",
  "semoga hari-harimu selalu menemukan alasan untuk tersenyum.",
  "i'm genuinely proud of the person you're becoming.",
  "take your time, there's no need to rush everything.",
  "jangan lupa memberi dirimu sendiri sedikit ruang untuk beristirahat.",
  "you are doing better than you think.",
  "semoga setiap langkah kecilmu membawa sesuatu yang baik.",
  "keep growing, keep learning, and keep being yourself.",
  "not every day has to be perfect to be meaningful.",
  "aku berharap kamu selalu dikelilingi hal-hal yang membuatmu merasa dihargai.",
  "you don't have to have everything figured out today.",
  "semoga keberanianmu selalu lebih besar daripada keraguanmu.",
  "be gentle with yourself; you're learning as you go.",
  "aku harap kamu selalu punya tempat untuk pulang dan merasa tenang.",
  "your efforts matter, even when nobody sees them.",
  "may this year bring clarity to the things you've been wondering about.",
  "jangan mengecilkan pencapaianmu hanya karena terlihat sederhana.",
  "you are allowed to outgrow old versions of yourself.",
  "semoga hal-hal baik datang tanpa harus selalu kamu perjuangkan sendirian.",
  "keep a little room in your heart for unexpected happiness.",
  "aku harap kamu tidak kehilangan rasa ingin tahu terhadap dunia.",
  "you can take a break without giving up on your dreams.",
  "may you meet people who make kindness feel effortless.",
  "pelan-pelan juga tetap sebuah kemajuan.",
  "your presence can make an ordinary day feel warmer.",
  "semoga kamu semakin percaya pada kemampuan dirimu sendiri.",
  "choose peace whenever you can, and courage whenever you must.",
  "jangan lupa merayakan dirimu, bahkan untuk hal-hal kecil.",
  "you deserve the same patience you so freely give to others.",
  "may your next chapter feel lighter, brighter, and more yours.",
  "tidak apa-apa jika perjalananmu berbeda dari orang lain.",
  "i hope you keep finding reasons to be excited about tomorrow.",
  "semoga setiap doa baik menemukan jalannya untuk menjadi nyata.",
  "you are more than the things you haven't achieved yet.",
  "another year to discover, to learn, and to become. enjoy it."
];

const timeZones = {
  WIB: { zone: "Asia/Jakarta", offset: "UTC+7" },
  WITA: { zone: "Asia/Makassar", offset: "UTC+8" },
  WIT: { zone: "Asia/Jayapura", offset: "UTC+9" }
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function renderMessages() {
  const container = $("#message-grid");
  if (!container) return;
  const fragment = document.createDocumentFragment();
  birthdayMessages.forEach((message, index) => {
    const article = document.createElement("article");
    article.className = "message-card reveal";
    const number = String(index + 1).padStart(2, "0");
    article.innerHTML = `<span class="message-index">A LITTLE REMINDER · ${number}</span><p></p><small>for your new chapter</small>`;
    $("p", article).textContent = message;
    fragment.appendChild(article);
  });
  container.appendChild(fragment);
}

function initializeClock() {
  const dateNode = $("#clock-date");
  const timeNode = $("#clock-time");
  const select = $("#timezone-select");
  const offsetNode = $("#utc-offset");
  if (!dateNode || !timeNode || !select || !offsetNode) return;

  let selectedZone = select.value || "WIB";
  const dateFormatter = (zone) => new Intl.DateTimeFormat("id-ID", {
    timeZone: zone, weekday: "long", day: "2-digit", month: "long", year: "numeric"
  });
  const timeFormatter = (zone) => new Intl.DateTimeFormat("id-ID", {
    timeZone: zone, hour: "2-digit", minute: "2-digit", second: "2-digit",
    hourCycle: "h23"
  });

  function updateClock() {
    const now = new Date();
    const config = timeZones[selectedZone];
    dateNode.textContent = dateFormatter(config.zone).format(now).toLocaleUpperCase("id-ID");
    timeNode.textContent = timeFormatter(config.zone).format(now);
    offsetNode.textContent = config.offset;
  }
  select.addEventListener("change", () => {
    selectedZone = select.value;
    updateClock();
  });
  updateClock();
  const timer = window.setInterval(updateClock, 1000);
  window.addEventListener("pagehide", () => window.clearInterval(timer), { once: true });
}

function initializeNavigation() {
  const links = $$(".nav-link");
  const sections = links.map(link => $(link.getAttribute("href"))).filter(Boolean);
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`));
    });
  }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
  sections.forEach(section => observer.observe(section));
  links.forEach(link => link.addEventListener("click", () => {
    const target = $(link.getAttribute("href"));
    if (target) target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }));
}

function initializeReveal() {
  const nodes = $$(".reveal");
  if (!("IntersectionObserver" in window)) {
    nodes.forEach(node => node.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  nodes.forEach(node => observer.observe(node));
}

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function initializeMediaAvailability() {
  const photoCards = $$(".photo-card");
  let availablePhotos = 0;
  photoCards.forEach(card => {
    const image = $("img", card);
    image.addEventListener("load", () => { availablePhotos += 1; }, { once: true });
    image.addEventListener("error", () => {
      card.remove();
      const remaining = $$(".photo-card").length;
      if (remaining === 0) $("#photo-empty").hidden = false;
    }, { once: true });
  });
  const videoCards = $$(".video-feature");
  videoCards.forEach(card => {
    const video = $("video", card);
    video.addEventListener("error", () => {
      card.remove();
      if ($$(".video-feature").length === 0) $("#video-empty").hidden = false;
    }, { once: true });
    video.addEventListener("loadedmetadata", () => {
      // Metadata is read from the supplied file; the authored ratio container remains the specified ratio.
      card.dataset.loaded = "true";
    }, { once: true });
  });
}

function initializeLightbox() {
  const lightbox = $("#lightbox");
  const content = $("#lightbox-content");
  const closeButton = $("#lightbox-close");
  const previousButton = $("#lightbox-prev");
  const nextButton = $("#lightbox-next");
  const counter = $("#lightbox-counter");
  let mediaItems = [];
  let currentIndex = 0;
  let touchStartX = 0;
  let previousFocus = null;

  function refreshItems() {
    mediaItems = [
      ...$$(".photo-card").map(card => ({ type: "image", src: card.dataset.src, alt: $("img", card)?.alt || "Foto kenangan" })),
      ...$$(".video-feature").map(card => ({ type: "video", src: card.dataset.src, alt: "Video kenangan" }))
    ];
  }
  function renderCurrent() {
    const item = mediaItems[currentIndex];
    if (!item) return;
    content.replaceChildren();
    let element;
    if (item.type === "image") {
      element = document.createElement("img");
      element.src = item.src;
      element.alt = item.alt;
    } else {
      element = document.createElement("video");
      element.src = item.src;
      element.controls = true;
      element.autoplay = true;
      element.playsInline = true;
      element.preload = "metadata";
    }
    content.appendChild(element);
    counter.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(mediaItems.length).padStart(2, "0")}`;
    previousButton.disabled = mediaItems.length < 2;
    nextButton.disabled = mediaItems.length < 2;
  }
  function openAt(itemType, source) {
    refreshItems();
    const found = mediaItems.findIndex(item => item.type === itemType && item.src === source);
    if (found < 0) return;
    currentIndex = found;
    previousFocus = document.activeElement;
    renderCurrent();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    closeButton.focus();
  }
  function close() {
    if (!lightbox.classList.contains("is-open")) return;
    const activeVideo = $("video", content);
    if (activeVideo) { activeVideo.pause(); activeVideo.removeAttribute("src"); activeVideo.load(); }
    content.replaceChildren();
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus();
  }
  function move(direction) {
    if (mediaItems.length < 2) return;
    const activeVideo = $("video", content);
    if (activeVideo) activeVideo.pause();
    currentIndex = (currentIndex + direction + mediaItems.length) % mediaItems.length;
    renderCurrent();
  }

  $$(".photo-card").forEach(card => card.addEventListener("click", () => openAt("image", card.dataset.src)));
  $$(".video-feature").forEach(card => {
    card.addEventListener("click", event => {
      if (event.target.closest("video")) return;
      openAt("video", card.dataset.src);
    });
    $(".video-expand", card)?.addEventListener("click", event => {
      event.stopPropagation();
      openAt("video", card.dataset.src);
    });
  });
  closeButton.addEventListener("click", close);
  previousButton.addEventListener("click", () => move(-1));
  nextButton.addEventListener("click", () => move(1));
  lightbox.addEventListener("click", event => { if (event.target === lightbox) close(); });
  document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("is-open")) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  });
  lightbox.addEventListener("touchstart", event => { touchStartX = event.changedTouches[0].screenX; }, { passive: true });
  lightbox.addEventListener("touchend", event => {
    const delta = event.changedTouches[0].screenX - touchStartX;
    if (Math.abs(delta) > 55) move(delta > 0 ? -1 : 1);
  }, { passive: true });
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainder}`;
}

function initializeMusicPlayer() {
  const audio = $("#birthday-audio");
  const playButton = $("#play-button");
  const playIcon = $("#play-icon");
  const progress = $("#music-progress");
  const currentTime = $("#current-time");
  const duration = $("#duration");
  const status = $("#player-status");
  const cassette = $("#cassette");
  if (!audio || !playButton || !progress) return;

  let hasSource = true;
  audio.addEventListener("error", () => {
    hasSource = false;
    audio.pause();
    cassette.classList.remove("is-playing");
    playIcon.textContent = "▶";
    playButton.setAttribute("aria-label", "Audio belum tersedia");
    status.textContent = "Tambahkan file all-about-you-babe.mp3 ke assets/audio untuk mengaktifkan pemutar.";
  });
  audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audio.duration);
    status.textContent = "Ready when you are.";
    hasSource = true;
  });
  audio.addEventListener("timeupdate", () => {
    currentTime.textContent = formatTime(audio.currentTime);
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      progress.value = String((audio.currentTime / audio.duration) * 100);
    }
  });
  audio.addEventListener("play", () => {
    cassette.classList.add("is-playing");
    playIcon.textContent = "Ⅱ";
    playButton.setAttribute("aria-label", "Jeda musik");
    status.textContent = "Now playing · All About You, Babe.";
  });
  audio.addEventListener("pause", () => {
    cassette.classList.remove("is-playing");
    playIcon.textContent = "▶";
    playButton.setAttribute("aria-label", "Putar musik");
    if (!audio.ended && hasSource) status.textContent = "Paused.";
  });
  audio.addEventListener("ended", () => {
    progress.value = "0";
    currentTime.textContent = "0:00";
    status.textContent = "A little song, ready to play again.";
  });
  audio.addEventListener("waiting", () => { status.textContent = "Loading audio…"; });
  audio.addEventListener("canplay", () => { if (hasSource) status.textContent = "Ready when you are."; });

  playButton.addEventListener("click", async () => {
    if (!hasSource || audio.error) {
      showToast("Tambahkan file audio terlebih dahulu.");
      return;
    }
    if (audio.paused) {
      try { await audio.play(); }
      catch (error) { status.textContent = "Audio belum dapat diputar. Periksa file audio."; }
    } else {
      audio.pause();
    }
  });
  progress.addEventListener("input", () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      audio.currentTime = (Number(progress.value) / 100) * audio.duration;
    }
  });
}

function initializeVideoPlayback() {
  const videos = $$(".gallery-video");
  videos.forEach(video => {
    video.addEventListener("play", () => {
      videos.filter(other => other !== video).forEach(other => other.pause());
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderMessages();
  initializeClock();
  initializeNavigation();
  initializeReveal();
  initializeMediaAvailability();
  initializeLightbox();
  initializeMusicPlayer();
  initializeVideoPlayback();
});
