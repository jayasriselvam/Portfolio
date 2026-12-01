# Jayasri Selvam: Portfolio

My personal portfolio website, showcasing my skills, projects and education as a Java Full Stack Developer.

**Live site:** _add your GitHub Pages link here_

## Features

- Hero section with a typing animation and "Open to work" status
- About, Skills, Projects, Education timeline and Contact sections
- Projects and skills rendered from JavaScript data, so adding a project means adding one object
- Contact form that opens the visitor's email app with the message filled in (no server needed)
- Dark / light mode (follows the system setting, remembered with localStorage)
- Scroll animations with IntersectionObserver, active link highlighting, back-to-top button
- Fully responsive with a collapsible mobile menu
- Accessible: semantic HTML, ARIA labels, respects "reduce motion"

## Tech Stack

HTML5 · CSS3 · JavaScript (ES6+) · Bootstrap 5 · Bootstrap Icons · Google Fonts (Poppins)

## Before publishing: checklist

1. **GitHub link:** in `script.js`, replace `YOUR-GITHUB-USERNAME` in `CONFIG.github`. The GitHub icons stay hidden until you do.
2. **Project links:** in `script.js`, fill in `live` and `code` for each project in `PROJECTS`.
3. **Resume:** save your resume as `resume.pdf` in this folder (the "Download resume" button points to it).
4. **Photo (optional):** save a photo as `photo.jpg` in this folder. It replaces the "JS" initials automatically.
5. **Screenshots (optional):** put project screenshots in an `images` folder and set `image: "images/weather.png"` in `PROJECTS`.
6. **Course details:** in `index.html`, search for `TODO` and add your Java Full Stack course institute and year.

## Project Structure

```
portfolio/
├── index.html    # Page layout and sections
├── style.css     # Colours, layout, animations, dark mode
├── script.js     # CONFIG (links), SKILLS, PROJECTS + all interactivity
├── resume.pdf    # (add yours)
├── photo.jpg     # (optional)
└── README.md
```

## Deploy on GitHub Pages

1. Create a repository named **`YOUR-USERNAME.github.io`** (exactly your GitHub username + `.github.io`).
2. Upload all the files to it.
3. Go to **Settings → Pages**, choose the `main` branch and save.
4. Your site will be live at `https://YOUR-USERNAME.github.io` within a minute or two.

Using that special repository name gives you the shortest, cleanest link for your resume and LinkedIn.
Your other projects (in their own repositories) will then be at `https://YOUR-USERNAME.github.io/weather-dashboard/` and so on.
