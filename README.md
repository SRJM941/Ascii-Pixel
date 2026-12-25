# 🎨 Ascii-Pixel

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=25&pause=1000&color=00E5FF&center=true&vCenter=true&width=500&lines=Pixels+to+Characters;Colourful+ASCII+Animations;Every+Frame+Tells+a+Story!" alt="Animated typing banner" />
</p>

<p align="center">
  <img src="assets/ascii-demo.gif" width="90%" alt="ChromASCII Demo" />
</p>

<p align="center">
  <b>Turning pixels into colourful characters.</b>
  <br/>
  Transforming ordinary videos into colourful ASCII animations while preserving their original RGB colours.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.x-00E5FF?style=for-the-badge&logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/OpenCV-Processing-7B68EE?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Pygame-Rendering-FF9F43?style=for-the-badge" />
</p>

---

### ✨ Features

- 🎨 Original RGB colour preservation
- 🔤 Pixel-to-ASCII conversion
- 🎬 Real-time video animation
- ⚙️ Adjustable ASCII resolution
- ⚡ Smooth frame rendering

### 🛠️ Built With

- JavaScript · HTML5 Canvas · Vite (web app)
- Python · OpenCV · NumPy · Pygame (desktop scripts)

---

## 🌐 Web App (Image & Video → ASCII, in the browser)

A static web app that converts a photo or a user-selected video into colourful ASCII art live on `<canvas>` — no server, no uploads, everything runs locally in your browser.

- Loads a default sample photo on start, with an option to upload your own photo.
- Switch to **Video** mode and upload your own video file to see it rendered as animated ASCII.
- Adjustable resolution (columns), colour/greyscale toggle, brightness inversion, and PNG export.

### Run locally

```bash
npm install
npm run dev
```

Then open the printed `http://localhost:5173/` URL.

### Build

```bash
npm run build   # outputs to dist/, base path set for GitHub Pages
npm run preview -- --base=/Ascii-Pixel/   # preview the production build locally
```

### Deploy to GitHub Pages

Pushing to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the app and publishes `dist/` via GitHub Pages (Actions-based deployment). Enable it once under the repo's **Settings → Pages → Source → GitHub Actions**. The live site is served at:

```
https://<github-username>.github.io/Ascii-Pixel/
```

---

## 🐍 Desktop Scripts (Python + OpenCV + Pygame)

`ascii_video.py` / `colour_eye.py` / `eye.py` render a local video file (`eye.mp4`) as ASCII art in a Pygame window.

### 🚀 Run Locally

```bash
pip install opencv-python numpy pygame
python ascii_video.py
```

---

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:00E5FF,100:7B68EE&height=100&section=footer" width="100%" />
</p>

<p align="center">
  <i>Every pixel tells a story, one character at a time.</i>
  <br/><br/>
  Made with ❤️ and Python
</p>
