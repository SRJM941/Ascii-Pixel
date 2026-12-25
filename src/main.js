// Ascii-Pixel web app
// Converts an image or a user-selected video into colourful ASCII art on a <canvas>,
// mirroring the brightness -> character mapping used by the original Python scripts
// (eye.py / colour_eye.py) but running entirely in the browser.

const ASCII_CHARS = " .:-=+*#%@";
const MAX_INDEX = ASCII_CHARS.length - 1;
const FONT_SIZE = 9;
const FONT_FAMILY = `bold ${FONT_SIZE}px "Courier New", monospace`;
// import.meta.env.BASE_URL resolves to the configured Vite `base`
// (e.g. "/" locally, "/Ascii-Pixel/" on GitHub Pages).
const DEFAULT_IMAGE_SRC = `${import.meta.env.BASE_URL}images/default-photo.jpg`;

const canvas = document.getElementById("ascii-canvas");
const ctx = canvas.getContext("2d", { willReadFrequently: true });

const sourceImage = document.getElementById("source-image");
const sourceVideo = document.getElementById("source-video");

const modeButtons = document.querySelectorAll(".mode-btn");
const fileInput = document.getElementById("file-input");
const fileLabel = document.getElementById("file-label");
const resetDefaultBtn = document.getElementById("reset-default");
const colsRange = document.getElementById("cols-range");
const colsValue = document.getElementById("cols-value");
const colorToggle = document.getElementById("color-toggle");
const invertToggle = document.getElementById("invert-toggle");
const videoControls = document.querySelector(".video-controls");
const playPauseBtn = document.getElementById("play-pause");
const videoStatus = document.getElementById("video-status");
const emptyState = document.getElementById("empty-state");
const downloadBtn = document.getElementById("download-btn");

// Offscreen canvas used to downsample the source image/frame to a COLS x ROWS grid.
const sampleCanvas = document.createElement("canvas");
const sampleCtx = sampleCanvas.getContext("2d", { willReadFrequently: true });

let mode = "image";
let cols = Number(colsRange.value);
let animationHandle = null;
let hasVideoSource = false;

// Measure monospace cell size once (depends only on font, not content).
ctx.font = FONT_FAMILY;
const CELL_W = Math.ceil(ctx.measureText("A").width);
const CELL_H = Math.ceil(FONT_SIZE * 1.3);

function computeRows(mediaWidth, mediaHeight, columns) {
  const rows = Math.round((columns * mediaHeight) / mediaWidth * (CELL_W / CELL_H));
  return Math.max(1, rows);
}

function brightnessToChar(brightness, invert) {
  const value = invert ? 255 - brightness : brightness;
  const index = Math.min(MAX_INDEX, Math.floor((value / 255) * MAX_INDEX));
  return ASCII_CHARS[index];
}

function renderFrame(mediaElement, mediaWidth, mediaHeight) {
  if (!mediaWidth || !mediaHeight) return;

  const rows = computeRows(mediaWidth, mediaHeight, cols);

  sampleCanvas.width = cols;
  sampleCanvas.height = rows;
  sampleCtx.drawImage(mediaElement, 0, 0, cols, rows);

  let pixels;
  try {
    pixels = sampleCtx.getImageData(0, 0, cols, rows).data;
  } catch (err) {
    // getImageData throws on tainted canvases (e.g. cross-origin images without CORS).
    console.error("Could not read pixel data:", err);
    return;
  }

  canvas.width = cols * CELL_W;
  canvas.height = rows * CELL_H;
  ctx.font = FONT_FAMILY;
  ctx.textBaseline = "top";
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const preserveColor = colorToggle.checked;
  const invert = invertToggle.checked;

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const i = (y * cols + x) * 4;
      const r = pixels[i];
      const g = pixels[i + 1];
      const b = pixels[i + 2];

      // Same luminance weights OpenCV uses for BGR2GRAY / RGB2GRAY.
      const brightness = 0.299 * r + 0.587 * g + 0.114 * b;
      const char = brightnessToChar(brightness, invert);

      if (char !== " ") {
        ctx.fillStyle = preserveColor ? `rgb(${r}, ${g}, ${b})` : "#ffffff";
        ctx.fillText(char, x * CELL_W, y * CELL_H);
      }
    }
  }
}

function renderImageOnce() {
  if (!sourceImage.naturalWidth) return;
  renderFrame(sourceImage, sourceImage.naturalWidth, sourceImage.naturalHeight);
}

function videoLoop() {
  if (sourceVideo.paused || sourceVideo.ended) return;
  renderFrame(sourceVideo, sourceVideo.videoWidth, sourceVideo.videoHeight);
  animationHandle = requestAnimationFrame(videoLoop);
}

function stopVideoLoop() {
  if (animationHandle) {
    cancelAnimationFrame(animationHandle);
    animationHandle = null;
  }
}

function setMode(nextMode) {
  mode = nextMode;
  modeButtons.forEach((btn) => {
    const active = btn.dataset.mode === mode;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  fileInput.accept = mode === "video" ? "video/*" : "image/*";
  fileLabel.textContent = mode === "video" ? "Upload a video" : "Upload your own photo";
  resetDefaultBtn.hidden = mode === "video";
  videoControls.hidden = mode !== "video";

  stopVideoLoop();

  if (mode === "image") {
    emptyState.hidden = true;
    canvas.hidden = false;
    renderImageOnce();
  } else {
    if (hasVideoSource) {
      emptyState.hidden = true;
      canvas.hidden = false;
      sourceVideo.play();
    } else {
      emptyState.hidden = false;
      canvas.hidden = true;
    }
  }
}

modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => setMode(btn.dataset.mode));
});

fileInput.addEventListener("change", () => {
  const file = fileInput.files && fileInput.files[0];
  if (!file) return;

  const objectUrl = URL.createObjectURL(file);

  if (mode === "video") {
    stopVideoLoop();
    sourceVideo.src = objectUrl;
    sourceVideo.onloadedmetadata = () => {
      hasVideoSource = true;
      emptyState.hidden = true;
      canvas.hidden = false;
      sourceVideo.play();
    };
  } else {
    sourceImage.onload = () => {
      renderImageOnce();
      URL.revokeObjectURL(objectUrl);
    };
    sourceImage.src = objectUrl;
  }
});

resetDefaultBtn.addEventListener("click", () => {
  sourceImage.onload = renderImageOnce;
  sourceImage.src = DEFAULT_IMAGE_SRC;
});

colsRange.addEventListener("input", () => {
  cols = Number(colsRange.value);
  colsValue.textContent = String(cols);
  if (mode === "image") {
    renderImageOnce();
  }
});

colorToggle.addEventListener("change", () => {
  if (mode === "image") renderImageOnce();
});

invertToggle.addEventListener("change", () => {
  if (mode === "image") renderImageOnce();
});

playPauseBtn.addEventListener("click", () => {
  if (sourceVideo.paused) {
    sourceVideo.play();
  } else {
    sourceVideo.pause();
  }
});

sourceVideo.addEventListener("play", () => {
  playPauseBtn.textContent = "⏸ Pause";
  videoStatus.textContent = "Playing…";
  stopVideoLoop();
  animationHandle = requestAnimationFrame(videoLoop);
});

sourceVideo.addEventListener("pause", () => {
  playPauseBtn.textContent = "▶ Play";
  videoStatus.textContent = "Paused";
  stopVideoLoop();
});

sourceVideo.addEventListener("ended", () => {
  videoStatus.textContent = "Ended";
  stopVideoLoop();
});

downloadBtn.addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "ascii-pixel.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
});

// Boot: load the default photo in image mode.
sourceImage.onload = renderImageOnce;
sourceImage.src = DEFAULT_IMAGE_SRC;
setMode("image");
