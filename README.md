# Nadiya Birthday — Naks Klipunk

A premium, responsive birthday website created for **Nadiya Munika Putri** by **Naks Klipunk**. The experience combines a sky-blue and soft-pink identity, liquid-glass navigation, Indonesian time-zone clock, curated birthday notes, personal media galleries, a vintage letter, and a cassette-inspired music player.

## 1. Features

- Apple-inspired floating glass navigation with active section state.
- Live clock for WIB (`Asia/Jakarta`), WITA (`Asia/Makassar`), and WIT (`Asia/Jayapura`).
- Indonesian day/date formatting and explicit UTC offset.
- 35 original Indonesian-English birthday messages.
- Dedicated video gallery with one 4:3 and one 16:9 slot.
- Dedicated photo gallery with six 9:16, one 4:3, and four 3:4 slots.
- Custom full-screen media viewer with background blur, keyboard controls, Escape-to-close, and touch swiping.
- Vintage stationery letter with partially rolled upper and lower edges. The letter text is preserved as supplied.
- Black cassette-inspired audio player with playback progress and reel animation.
- Scroll reveal, responsive layouts, and reduced-motion support.
- Static HTML/CSS/JavaScript; no framework, build process, database, or API key.

## 2. Technology stack

- HTML5
- CSS3 (custom properties, grid, flexbox, backdrop filters, responsive media queries)
- Vanilla JavaScript (Intl.DateTimeFormat, Date, IntersectionObserver, HTML media APIs)

Google Fonts are loaded from Google Fonts. If the visitor is offline or that service is unavailable, the design falls back to system serif and sans-serif fonts.

## 3. Exact source architecture

There are exactly four source/documentation files at the project root:

```text
nadiya-birthday/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── images/
    ├── videos/
    └── audio/
```

The `assets` directories contain only the personal media you add. They are not additional application source files. Keep the four root files named exactly as shown.

## 4. Add the eleven photographs

Copy your image files into `assets/images/` and use these exact names:

```text
photo-01.jpg
photo-02.jpg
photo-03.jpg
photo-04.jpg
photo-05.jpg
photo-06.jpg
photo-07.jpg
photo-08.jpg
photo-09.jpg
photo-10.jpg
photo-11.jpg
```

Required proportions:

| Files | Intended ratio |
|---|---:|
| photo-01.jpg through photo-06.jpg | 9:16 |
| photo-07.jpg | 4:3 |
| photo-08.jpg through photo-11.jpg | 3:4 |

Use good-quality images with the intended subject positioned safely inside the frame. The layout uses each ratio as its composition guide and does not stretch the image. If a file is missing or its path is incorrect, its card is removed; when all photo files are unavailable, a small explanatory message appears.

## 5. Add both videos

Copy your videos into `assets/videos/`:

```text
video-01.mp4
video-02.mp4
```

- `video-01.mp4`: intended 4:3 composition.
- `video-02.mp4`: intended 16:9 composition.

Use MP4/H.264 for broad browser support. Native video controls are available. Videos do not autoplay with sound. Missing files are removed from the gallery, and an explanatory message appears if both are unavailable.

## 6. Add the music file

Copy the audio file to:

```text
assets/audio/all-about-you-babe.mp3
```

The displayed title is **All About You, Babe.** and the artist is **Sal Priadi**. The site does not download or fetch the song. The player is activated only after the visitor presses Play. The cassette reel rotates while playback is active.

## 7. Replace the messages

Open `script.js` and find the `birthdayMessages` array near the top. Each array item is one displayed message. The project currently includes 35 unique messages. Keep the array entries as quoted JavaScript strings and separate them with commas.

## 8. Edit the letter

Open `index.html` and find the section with `id="letter"`. The letter is in the `.letter-body` element, with one paragraph per `<p>...</p>`. Edit the paragraph text there. Keep the surrounding elements and classes intact to preserve the vintage-paper styling.

## 9. Clock and time-zone selector

The clock uses the device's current system time via JavaScript `Date`, then formats that instant for the selected IANA time zone with `Intl.DateTimeFormat`.

| Selector | IANA time zone | UTC offset |
|---|---|---:|
| WIB | `Asia/Jakarta` | UTC+7 |
| WITA | `Asia/Makassar` | UTC+8 |
| WIT | `Asia/Jayapura` | UTC+9 |

The clock refreshes every second. It does not increment a manually maintained time value and does not hardcode the displayed date. The selected zone changes the formatted date and time without reloading the page.

## 10. Run locally

No package installation is needed.

**Recommended:** open the project folder in a simple local static server if your editor provides one. You can also open `index.html` directly in a modern browser. Some browser environments restrict local media loading when opened as a `file://` URL, so a local static server is preferable when testing video and audio.

Check that the four root files and all media paths are spelled exactly as documented.

## 11. Upload to GitHub

1. Sign in to GitHub and create a new repository named `nadiya-birthday`.
2. Choose the visibility you prefer.
3. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository root.
4. Upload the `assets/images/`, `assets/videos/`, and `assets/audio/` directories with your media files.
5. Confirm that `index.html` is at the root, not inside an additional nested project folder.
6. Commit the changes.

For large video files, check GitHub's current file-size limits before uploading. If a media file exceeds the normal Git file limit, use Git LFS or a suitable media-hosting arrangement and update the corresponding asset URL in `index.html`.

## 12. Deploy with Vercel

Deployment flow: **GitHub repository → Vercel → production website**.

1. Sign in to Vercel.
2. Choose **Add New → Project** (the exact label may vary).
3. Import the GitHub repository `nadiya-birthday`.
4. Set the root directory to the repository root.
5. Select the static/Other framework preset if Vercel asks for a framework.
6. Leave the Build Command empty because this is a plain static website.
7. No install command is required.
8. Set the Output Directory to `.` / project root if the current Vercel interface requires an explicit output directory. If Vercel automatically serves the root static files, keep its default.
9. Deploy.
10. Open the production URL and test the clock, navigation, galleries, letter, and music player.

No `vercel.json`, `package.json`, build tool, or server function is required for this project. Vercel's interface can change, so use the equivalent static/root settings if labels differ.

## 13. Automatic deployments and updates

When the GitHub repository is connected to Vercel, commits pushed to the configured production branch normally trigger a new production deployment. Other branches or pull requests can create preview deployments, depending on your Vercel project settings.

To update the live site:

1. Edit the relevant file or replace media in the correct asset directory.
2. Commit and push the changes to GitHub.
3. Wait for Vercel to finish the deployment.
4. Refresh the production URL. If an older asset remains cached, try a hard refresh.

## 14. Troubleshooting

### Images do not appear
- Confirm that the image is in `assets/images/`.
- Confirm exact filename spelling, extension, and capitalization.
- Confirm that the asset was committed and uploaded to GitHub.
- Confirm that the image is a supported browser format.

### Videos do not play
- Confirm both path and filename.
- Prefer MP4 encoded with H.264 video and AAC audio.
- Test the video file itself in a browser.
- Check the browser console and network panel for a 404 or unsupported codec.

### Music player says the audio is unavailable
- Confirm `assets/audio/all-about-you-babe.mp3` exists.
- Check capitalization and spelling.
- Ensure the MP3 is valid and was committed.
- Playback begins only after a user presses Play.

### Clock does not show the expected time
- Confirm the device's system clock is correct.
- Choose the intended WIB, WITA, or WIT option.
- The clock formats the device's current instant in the selected Indonesian time zone.

### Fonts look different
- The remote Google Fonts service may be blocked or unavailable. System fallback fonts are used automatically.

### Changes do not appear after deployment
- Confirm the latest commit reached the connected GitHub branch.
- Check the Vercel deployment status.
- Refresh the site or clear the browser cache.

## 15. Browser compatibility

Use a current version of Chrome, Edge, Firefox, or Safari. Modern CSS features such as `backdrop-filter`, `IntersectionObserver`, and HTML media controls are used. Browsers that do not support backdrop filters still display translucent surfaces with their fallback background. Reduced-motion preferences are respected.

## 16. Final checklist

- [ ] Four root source/documentation files are present.
- [ ] `index.html` is at repository root.
- [ ] Eleven photo assets use the documented names and intended proportions.
- [ ] Two video assets use the documented names and intended proportions.
- [ ] The MP3 file is present at the documented path.
- [ ] WIB, WITA, and WIT clock options work.
- [ ] Navigation and media viewer work on mobile and desktop.
- [ ] Audio playback is initiated by the visitor.
- [ ] Production URL has been tested after deployment.

**Deployment status:** This project is prepared for GitHub and Vercel. It has not been uploaded or deployed by this source package.
