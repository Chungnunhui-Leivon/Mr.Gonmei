# The Birthday Chronicles

A cinematic, mobile-first vanilla HTML/CSS/JavaScript birthday experience for Gaidinglung Gonmei.

## Run locally

Because the project uses local assets, serve it through a local web server:

```text
cd D:\Programming\Websites\thoipi
python -m http.server 8000
```

Open `http://localhost:8000`.

## Personalise content

Edit the `config` object in `script.js`. It contains:

- Recipient name and relationship
- Introduction
- Diary entries
- Qualities and wishes
- Mini-letter text
- Main manuscript
- Hidden message
- Final wish
- Signature
- Photograph path
- Music preference

The current hidden message is:

```text
The best way to know your worth is to see yourself through the eyes of those who cherish you.
```

## Replace the photograph

Place the replacement photo at `assets/images/final-polaroid.jpeg`, or update `config.photo` in `script.js`. It is loaded only when the epilogue begins.

Keep the image as a JPG, JPEG, PNG or WebP. The portrait is displayed using `object-fit: cover` without stretching.

## Replace or add music

The experience generates a soft ambient sound bed and subtle paper, seal, gift and reveal effects with the browser's Web Audio API. Audio starts only after the envelope is opened; the sound button mutes or restores the entire mix. No music or sound-effect files are required.

To replace the generated sound with an audio file:

1. Add an MP3 to `assets/audio/background-music.mp3`.
2. Add an `<audio>` implementation in `script.js`, or replace `startAmbientMusic()` with a local `HTMLAudioElement`.

Do not enable autoplay in HTML. The visible sound control is available after opening the envelope.

## Host

### GitHub Pages

Push the folder to a repository, open repository Settings > Pages, and select the branch and root folder.

### Netlify

Drag the project folder into Netlify Drop, or connect the repository and deploy from the root directory.
