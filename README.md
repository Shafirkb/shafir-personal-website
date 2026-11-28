# Shafir Kottupurath Basheer — Personal Portfolio

A responsive, single-page personal profile website built with plain HTML, CSS and JavaScript. The design uses blue and white only, with smooth scrolling, animated section reveals, a scroll progress indicator, and a mobile navigation menu.

## Project structure

- `index.html` — all page sections and content
- `styles.css` — responsive blue-and-white design and animations
- `script.js` — navigation, scroll progress and reveal animations
- `assets/shafir-profile.jpg` — supplied profile photo

## Preview locally

1. Extract this ZIP.
2. Open the project folder in Visual Studio Code.
3. Install the **Live Server** extension (or use any static local web server).
4. Right-click `index.html` and choose **Open with Live Server**.

## Publish to GitHub

Create a new empty GitHub repository, for example `shafir-personal-website`.

Open a terminal in this project folder and run:

```bash
git init
git add .
git commit -m "Create Shafir personal portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/shafir-personal-website.git
git push -u origin main
```

Replace `YOUR-GITHUB-USERNAME` with the actual GitHub username. If Git asks you to sign in, complete the GitHub authentication prompt.

## Deploy on Vercel

1. Sign in to https://vercel.com using GitHub.
2. Select **Add New → Project**.
3. Import the `shafir-personal-website` repository.
4. Framework Preset: **Other**.
5. Build Command: leave empty.
6. Output Directory: leave as `.` (or use the default static output setting if Vercel detects it).
7. Click **Deploy**.

Vercel will provide a live URL. Future pushes to the connected `main` branch will trigger automatic deployments.

## Update the website later

After editing the files, run:

```bash
git add .
git commit -m "Update personal website"
git push
```

Vercel will redeploy automatically after the push.

## Before going live

- Confirm the biography and service descriptions.
- Add real event/gallery photographs when available.
- Add official social profile URLs if they should appear.
- Test the phone and email links on mobile.
- Add a custom domain in Vercel if required.
