
(() => {
  "use strict";

  const ROOT = "";

  const scenes = [
    {
      id: "LA VILLA",
      title: "",
      eyebrow: "DOBRO DOŠLA U TAJNI VRT",
      duration: 16,
      media: [
        {
          type: "image",
          src: "01_LA_VILLA/kapija.jpg",
          position: "center",
          caption: "Svaka velika priča počinje jednim posebnim korakom."
        },
        {
          type: "image",
          src: "01_LA_VILLA/vila.jpg",
          position: "center",
          caption: "Čeka te svet pun lepote i novih mogućnosti."
        }
      ]
    },
    {
      id: "IL VIALE",
      title: "",
      eyebrow: "PUT KROZ VRT",
      duration: 16,
      media: [
        {
          type: "video",
          src: "IL_VIALE/aleja.mp4",
          caption: "Koračaj hrabro. Najlepši putevi vode ka snovima."
        },
        {
          type: "video",
          src: "IL_VIALE/put.mp4",
          caption: "Ne žuri. Uživaj u svakom koraku i svemu što te čeka."
        }
      ]
    },
    {
      id: "LA FONTANA",
      title: "",
      eyebrow: "FONTANA ŽELJA",
      duration: 10,
      media: [
        {
          type: "image",
          src: "_LA_FONTANA/fontana.jpg",
          position: "center",
          caption: "Neka svaka tvoja želja pronađe svoj put do ostvarenja."
        }
      ]
    },
    {
      id: "IL BELVEDERE",
      title: "",
      eyebrow: "POGLED U BUDUĆNOST",
      duration: 10,
      media: [
        {
          type: "image",
          src: "IL_BELVEDERE/terasa.jpg",
          position: "center",
          caption: "Pred tobom je čitav svet. Neka svaki zalazak sunca bude početak neke nove čarolije"
        }
      ]
    },
    {
      id: "IL PADIGLIONE",
      title: "",
      eyebrow: "JEDNA ŽELJA ZA TEBE",
      duration: 16,
      media: [
        {
          type: "image",
          src: "_IL_PADIGLIONE/paviljon.jpg",
          position: "center",
          caption: "Zastani na trenutak. Jedna posebna želja čeka samo tebe."
        },
        {
          type: "image",
          src: "_IL_PADIGLIONE/koverta.jpg",
          position: "center",
          caption: "A sada otvori ono što je od srca namenjeno tebi."
        }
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
  let currentVideo = null;
  let audio = null;
  let audioStarted = false;

  const FRAME_TIME = 8000;

  function clearTimer() {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  }

  function clearMedia() {
    if (!mediaBox) return;

    mediaBox.innerHTML = "";
    currentVideo = null;
  }

  function updateProgress() {
    if (progress) {
      progress.style.width = "0%";
    }
    if (timeLabel) {
      timeLabel.textContent = "00:00";
    }
  }

  function updateCaption(item) {
    if (sceneLine) {
      sceneLine.textContent = item.caption || "";
    }

    if (sceneCopy) {
      sceneCopy.hidden = !item.caption;
    }
  }

  function showMedia() {
    clearTimer();
    clearMedia();

    const scene = scenes[sceneIndex];
    const item = scene.media[mediaIndex];

    if (!item) {
      nextScene();
      return;
    }

    updateCaption(item);

    const src = ROOT + item.src;

    if (item.type === "video") {
      const video = document.createElement("video");

      video.src = src;
      video.autoplay = true;
      video.muted = true;
      video.playsInline = true;
      video.preload = "auto";
      video.style.objectPosition = item.position || "center 68%";

      mediaBox.appendChild(video);
      currentVideo = video;

      video.addEventListener("ended", nextMedia);
      video.addEventListener("error", () => {
        timer = setTimeout(nextMedia, FRAME_TIME);
      });

      video.play().catch(() => {
        timer = setTimeout(nextMedia, FRAME_TIME);
      });

      timer = setTimeout(() => {
        if (currentVideo === video) nextMedia();
      }, FRAME_TIME);

    } else {
      const img = document.createElement("img");

      img.src = src;
      img.alt = "";
      img.style.objectPosition = item.position || "center";

      mediaBox.appendChild(img);

      timer = setTimeout(nextMedia, FRAME_TIME);
    }

    if (counter) {
      counter.textContent =
        String(sceneIndex + 1).padStart(2, "0") +
        " / " +
        String(scenes.length).padStart(2, "0");
    }
  }

  function nextMedia() {
    if (paused) return;

    clearTimer();

    const scene = scenes[sceneIndex];

    mediaIndex++;

    if (mediaIndex < scene.media.length) {
      showMedia();
    } else {
      nextScene();
    }
  }

  function nextScene() {
    clearTimer();

    sceneIndex++;

    if (sceneIndex >= scenes.length) {
      finishFilm();
      return;
    }

    mediaIndex = 0;
    enterScene();
  }

  function enterScene() {
    const scene = scenes[sceneIndex];

    if (sceneEyebrow) {
      sceneEyebrow.textContent = scene.eyebrow || "";
    }

    if (sceneTitle) {
      sceneTitle.textContent = "";
      sceneTitle.hidden = true;
    }

    showMedia();
  }

  function startMusic() {
    if (audioStarted) return;

    audio = new Audio(ROOT + "muzika.mp3");
    audio.loop = true;
    audio.volume = 0.35;

    audio.play().then(() => {
      audioStarted = true;
    }).catch(() => {
      console.log("Muzika nije pronađena ili nije mogla da se pokrene.");
    });
  }

  function finishFilm() {
    clearTimer();
    clearMedia();

    if (sceneCopy) sceneCopy.hidden = true;
    if (letterWrap) letterWrap.hidden = false;

    if (counter) counter.textContent = "ZA TEBE";

    if (progress) progress.style.width = "100%";
    if (timeLabel) timeLabel.textContent = "00:00";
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
    enterScene();
  }

  function togglePause() {
    if (!stage || intro?.hidden !== true) return;

    paused = !paused;

    if (paused) {
      clearTimer();

      if (currentVideo) currentVideo.pause();

      if (audio) audio.pause();

      if (pauseButton) pauseButton.textContent = "▶";

    } else {
      if (currentVideo) {
        currentVideo.play().catch(() => {});
      }

      if (audio) {
        audio.play().catch(() => {});
      }

      if (pauseButton) pauseButton.textContent = "Ⅱ";

      showMedia();
    }
  }

  function restartFilm() {
    if (letterWrap) letterWrap.hidden = true;
    if (intro) intro.hidden = true;

    startFilm();
  }

  if (startButton) {
    startButton.addEventListener("click", startFilm);
  }

  if (pauseButton) {
    pauseButton.addEventListener("click", togglePause);
  }

  if (restartButton) {
    restartButton.addEventListener("click", restartFilm);
  }

  updateProgress();

})();
