# He Had No Crown — Live Christmas Greeting Card

A fast-serving, static interactive Christmas greeting card crafted from the original card photograph. Designed to fit cleanly across desktop, tablet, and mobile browsers (including iOS Safari and in-app WebViews) with zero build steps or frameworks.

**Live Site:** [https://askhope.github.io/christmas-letter/](https://askhope.github.io/christmas-letter/)
- Telugu direct link: [https://askhope.github.io/christmas-letter/?lang=te](https://askhope.github.io/christmas-letter/?lang=te)
- Full letter immediately: [https://askhope.github.io/christmas-letter/?full=1](https://askhope.github.io/christmas-letter/?full=1)

## Features

- **Bilingual English & Telugu**: Seamless switching between English (`Lora`) and Telugu (`Noto Serif Telugu`), with natural Telugu control labels and automatic zero-scroll fitting for both languages.
- **Christ Highlights**: Names, titles, and reverent pronouns referring to Christ are highlighted in bold crimson (`#9c1c29`) with a soft warm hover glow.
- **Live Typing & Signature Animation**: Human-paced typewriter animation with punctuation pauses, a zero-width caret (no layout shift on completion), animated SVG filigree divider, stroke-by-stroke SVG calligraphy signature in English (`assets/signature.png`), and an ink-reveal signature in Telugu (`ఆర్నాల్డ్ సుజాన్ కట్రు`).
- **Authentic High-Res Linen & Corner Garlands**: Full-bleed burgundy woven linen texture (`assets/linen-hd.jpg`, seamless `384×384` sharpened swatch sampled from the original photo), cotton paper fiber texture, deckle-edged card clip-path, and full-resolution evergreen corner garlands with permanently twinkling fairy lights and gold bauble glints.
- **Multi-Plane Parallax (Crisp Text)**: Pointer and mobile gyroscope (`deviceorientation`) parallax across the linen background, corner garlands, and card shadow while keeping the letter text razor-sharp and pixel-snapped.
- **Snowfall & Candlelight Motes**: High-DPI canvas snowfall (`Snow` / `Flurry` / `Off`) with rising golden stardust motes rendered strictly behind the letter card so flakes never cover the text.
- **Background Piano Music**: Loops `assets/music.mp3` continuously at `70%` volume independently of the typing Pause button, with an **On / Off** toggle and automatic tap-unlock fallback on mobile browsers.
- **Smoked-Burgundy Liquid Glass Controls**: Vertically stacked bottom-right dock (collapsible to a compact button on mobile) featuring:
  - **EN / తె** — Switch between English and Telugu
  - **Pause / Resume / Play** — Control typing (does not pause music)
  - **Replay** — Restart the letter animation
  - **Full** — Show the complete letter immediately
  - **Speed (`1×` / `2×`)** — Toggle typing pace
  - **Size (`1×` / `2×`)** — Switch between fitted zero-scroll text and genuinely doubled scrollable text
  - **Snow / Flurry / Off** — Toggle snowfall intensity
  - **Music (On / Off)** — Toggle looping background piano track
  - **Share** — Copy the site link (preserving `?lang=te` when in Telugu)
  - **Photo** — Temporarily pause parallax, hide controls, and download a high-resolution JPG snapshot (`3×` desktop / `4×` mobile scale, `0.98` JPEG quality)
- **Mobile Preferences Popup**: On mobile viewports, a bilingual **Preferences · ప్రాధాన్యతలు** popup opens on load with a 10-second auto-continue countdown (resetting on every selection). Tapping **Continue · కొనసాగించు** also unlocks background audio reliably on iOS/Android.
- **No Keyboard Shortcuts**: All interactions are driven purely by the on-screen controls and tap/pointer gestures.

## Local Preview

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.
