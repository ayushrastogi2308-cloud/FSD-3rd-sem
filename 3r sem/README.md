# A Birthday Story

A small React + Vite birthday experience with a scrolling memory gallery, love letters, a matching game with a final question gate, a locally saved diary, gift reveal, optional music, and a real QR code for a public video link.

## Publish a shareable link with Vercel

Deploy the project to Vercel to publish a shareable link:

1. Install [Node.js](https://nodejs.org/) if it is not already installed.
2. Open a terminal in this project folder and run `npx vercel --prod`.
3. Follow the prompts to sign in or create a Vercel account and deploy the project. Vercel detects the Vite build settings automatically.
4. Share the production URL printed when deployment finishes. It stays available while the Vercel project is deployed; you do not need to keep your computer on.

Deploy again with `npx vercel --prod` whenever you want to publish changes. The deployed site runs independently of your computer.

## Personalize the story

Edit [`src/data/birthdayContent.js`](src/data/birthdayContent.js). It contains the name, heading and introduction, gallery captions and image paths, letters, floating reveal messages, game clues, final question and answer, completion message, final gift message, video URL, and optional music URL. The included copy is generic placeholder text, not personal memories.

### Add photographs

1. Copy your image files into `public/images/`.
2. Update the matching `image` fields in `src/data/birthdayContent.js` to paths such as `/images/our-day.jpg` (not `public/images/our-day.jpg`).
3. Use JPG, PNG, or WebP images. Keep the originals reasonably sized for quick loading.
4. For the gallery, each item has an `image`, `caption`, and optional frame `tone`. Floating reveals use an `image` and `message`.

If a path is missing or an image cannot load, the gallery and lightbox show a helpful placeholder rather than a broken-image icon. There are no real photographs in this starter project; replace the sample filenames with your own.

### Add or edit letters and clues

Add a new object to `loveLetters` with a `title` and `note`. The number of letters can be changed freely. The game uses four symbol pairs; update `gameClues` to match the progress you want. Set `gameQuestion` and `gameAnswer` to personalize the final question. The answer ignores letter case and spaces/punctuation, but otherwise must match.

### Use the diary

Write in the diary in Scene B and select **Save page**. Entries are dated, saved in this browser's local storage, and can be browsed with the older/newer controls. New writing reveals across the page; changing entries uses a page-turn animation. Entries stay on this device and are not uploaded or shared. Clearing browser storage removes them.

### Configure the video QR code

Set `videoUrl` in `src/data/birthdayContent.js` to the full, publicly accessible **HTTPS** URL of the video, for example a share link from a video host or cloud service that the recipient can open. The app creates a QR code for that URL only after the gift is opened and shows a direct “Watch your video” link alongside it. Alternatively, place an existing QR image in `public/images/` and set `qrImage` to its public path (for example, `/images/scan me.png`). The uploaded QR image is shown after the gift is opened when there is no valid `videoUrl`; a configured HTTPS video URL takes precedence.

A path such as `/videos/clip.mp4` or a local computer path works only on your copy of the website. It will not work when scanned from another phone. Upload the video to a service that provides a shareable HTTPS link and check that the recipient has permission to view it.

### Optional music

Copy an audio file into `public/music/`, then set `musicUrl` to a path such as `/music/song.mp3`. Music never starts automatically; the recipient must use the play control. You can also set it to an empty string to leave music disabled.

## Interaction and accessibility notes

- The gallery loops continuously, pauses on hover/focus, and opens a keyboard-operable lightbox.
- The “Not today” button moves within the question area on pointer approach, touch, or click. “Yes, always” starts the transition into Scene B.
- Letters open in dialogs; press Escape or use the close button to dismiss them.
- Floating surprises spawn every 4–7 seconds in positions checked against interactive controls.
- Match all four pairs to open the final-question dialog. Only the correct answer unlocks the gift; then open it to reveal the video section.
- Diary entries persist locally in the current browser and device.
- Music has an explicit play action. Missing photos, music, or video links have visible fallbacks.
- Motion is reduced when the operating system requests reduced motion.

## Quick test checklist

- [ ] `npm run lint` completes without errors.
- [ ] `npm run build` creates the production bundle.
- [ ] Open a gallery photo and close the lightbox with Escape.
- [ ] Try both birthday answers on desktop and touch/mobile.
- [ ] Open each letter and dismiss the note.
- [ ] Wait for a floating reveal, open it, then confirm new reveals continue appearing.
- [ ] Match the pairs, submit an incorrect answer, and confirm the gift remains locked.
- [ ] Answer correctly, verify the gift unlocks, then restart the game and verify it locks again.
- [ ] Save two diary entries, page between them, and reload to confirm local persistence.
- [ ] Add a public HTTPS video URL and verify the QR and direct link target that URL.
- [ ] Check the page at desktop and narrow mobile widths, and test with reduced motion enabled.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:
