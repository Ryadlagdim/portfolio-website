# Portfolio Website

**Live demo:** [https://ryadlagdim.github.io/portfolio-website/](https://ryadlagdim.github.io/portfolio-website/)

My personal portfolio as a full-stack web developer. Plain HTML, CSS and JavaScript: no build step, deployable as-is on GitHub Pages.

## Screenshots

![Home](screenshots/home.png)

![Mobile](screenshots/mobile.png)

Responsive from 375px phones to wide desktops:

<img src="screenshots/mobile-375.png" alt="Mobile view" width="260">

## Features

- Responsive single-page layout (hero, about, skills, projects, contact)
- Dark/light theme toggle, saved in `localStorage`
- Project cards rendered from a data array in `script.js`
- Accessible markup and meta description

## Run locally

Open `index.html`, or serve it:

```bash
python3 -m http.server 8000
```

## Deploy on GitHub Pages

1. Push this repository to GitHub.
2. Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. The site goes live at `https://<username>.github.io/<repo>/`.

## Structure

```
index.html    # markup
styles.css    # theme variables + layout (dark/light)
script.js     # theme toggle + project cards
```
