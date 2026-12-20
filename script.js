
(() => {
  "use strict";

  const ROOT = "/Happy-birthday-Lea-/";

  const scenes = [
    {
      eyebrow: "DOBRO DOŠLA U TAJNI VRT",
      media: [
        { src: "kapija.jpg", caption: "Svaka velika priča počinje jednim posebnim korakom." },
        { src: "vila.jpg", caption: "Čeka te svet pun lepote i novih mogućnosti." }
      ]
    },
    {
      eyebrow: "PUT KROZ VRT",
      media: [
        { src: "kapija.jpg", caption: "Koračaj hrabro. Najlepši putevi vode ka snovima." },
        { src: "terasa.jpg", caption: "Ne žuri. Uživaj u svakom koraku i svemu što te čeka." }
      ]
    },
    {
      eyebrow: "FONTANA ŽELJA",
      media: [
        { src: "fontana.jpg", caption: "Neka svaka tvoja želja pronađe svoj put do ostvarenja." }
      ]
    },
    {
      eyebrow: "POGLED U BUDUĆNOST",
      media: [
        { src: "terasa.jpg", caption: "Pred tobom je čitav svet. Neka svaki zalazak sunca bude početak neke nove čarolije." }
      ]
    },
    {
      eyebrow: "JEDNA ŽELJA ZA TEBE",
      media: [
        { src: "paviljon.jpg", caption: "Zastani na trenutak. Jedna posebna želja čeka samo tebe." },
        { src: "koverta.jpg", caption: "A sada otvori ono što je od srca namenjeno tebi." }
      ]
    }
  ];

  const stage = document.querySelector(".stage");
  const mediaBox = document.querySelector(".scene-media");
  const intro = document.querySelector(".intro");
  const sceneCopy = document.querySelector(".scene-copy");
  const sceneEyebrow = document.querySelector(".scene-copy .eyebrow");
  const sceneTitle = document.querySelector(".scene-copy h2");
  const sceneLine = document.querySelector(".scene-line");
  const counter = document.querySelector("#sceneCounter");
  const progress = document.querySelector(".progress-fill");
  const timeLabel = document.querySelector("#timeLabel");
  const letterWrap = document.querySelector(".letter-wrap");

  const startButton = document.querySelector(".start-button");
  const pauseButton = document.querySelector("#pauseButton");
  const restartButton = document.querySelector("#restartButton");

  let sceneIndex = 0;
  let mediaIndex = 0;
  let timer = null;
  let paused = false;
  let audio = null;
  let audioStarted = false;

  const FRAME_TIME = 8000;

  function clearTimer() {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  }

  function showMedia() {
    clearTimer();
    mediaBox.innerHTML = "";

    const scene = scenes[sceneIndex];
    const item = scene.media[mediaIndex];

    if (sceneEyebrow) sceneEyebrow.textContent = scene.eyebrow;
    if (sceneLine) sceneLine.textContent = item.caption;
    if (sceneCopy) sceneCopy.hidden = false;

    const img = document.createElement("img");
    img.src = ROOT + item.src;
    img.alt = "";
    img.loading = "eager";
    img.style.objectFit = "cover";
    img.style.objectPosition = "center";

    img.onerror = () => {
      console.error("Fotografija nije pronađena:", img.src);
    };

    mediaBox.appendChild(img);

    if (counter) {
      counter.textContent =
        String(sceneIndex + 1).padStart(2, "0") +
        " / 05";
    }

    timer = setTimeout(nextMedia, FRAME_TIME);
  }

  function nextMedia() {
    if (paused) return;

    const scene = scenes[sceneIndex];
    mediaIndex++;

    if (mediaIndex >= scene.media.length) {
      sceneIndex++;
      mediaIndex = 0;
    }

    if (sceneIndex >= scenes.length) {
      finishFilm();
    } else {
      showMedia();
    }
  }

  function startMusic() {
    if (audioStarted) return;

    audio = new Audio(ROOT + "muzika.mp3");
    audio.loop = true;
    audio.volume = 0.35;

    audio.play().then(() => {
      audioStarted = true;
    }).catch(() => {
      console.log("Muzika nije mogla da se pokrene.");
    });
  }

  function finishFilm() {
    clearTimer();
    mediaBox.innerHTML = "";

    if (sceneCopy) sceneCopy.hidden = true;
    if (letterWrap) letterWrap.hidden = false;
    if (counter) counter.textContent = "ZA TEBE";
    if (progress) progress.style.width = "100%";
  }

  function startFilm() {
    clearTimer();

    sceneIndex = 0;
    mediaIndex = 0;
    paused = false;

    if (intro) intro.hidden = true;
    if (letterWrap) letterWrap.hidden = true;
    if (pauseButton) pauseButton.textContent = "Ⅱ";

    startMusic();
    showMedia();
  }

  function togglePause() {
    if (!intro || !intro.hidden) return;

    paused = !paused;

    if (paused) {
      clearTimer();
      if (audio) audio.pause();
      if (pauseButton) pauseButton.textContent = "▶";
    } else {
      if (audio) audio.play().catch(() => {});
      if (pauseButton) pauseButton.textContent = "Ⅱ";
      showMedia();
    }
  }

  function restartFilm() {
    startFilm();
  }

  if (startButton) startButton.addEventListener("click", startFilm);
  if (pauseButton) pauseButton.addEventListener("click", togglePause);
  if (restartButton) restartButton.addEventListener("click", restartFilm);

})();
