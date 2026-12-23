# He Had No Crown — Live Christmas Greeting Card

A fast-serving, static interactive Christmas greeting card dissected directly from the original card photograph. Features layered burgundy linen and cotton paper textures, extracted corner evergreen garlands with live twinkling fairy lights, interactive 60fps canvas snowfall, subtle 3D parallax, a human-paced typing animation, and an animated reveal of the handwritten signature.

## Features

- **Dissected Layered Design**: Seamless burgundy linen backdrop (`assets/linen-bg.jpg`), cotton paper fiber texture (`assets/paper-texture.jpg`), traced deckle-edged paper card, extracted top-right and bottom-left pine/cedar garlands with baubles and pinecones (`assets/garland-*.jpg` + alpha masks), SVG filigree scroll divider, and the original handwritten signature (`assets/signature.png`).
- **Live Typing Animation**: Types out the letter word by word with natural punctuation pauses, a blinking crimson fountain-pen cursor, stroke-by-stroke divider drawing, and left-to-right handwritten signature sweep.
- **Interactive Snowfall**: Multi-plane canvas snowfall with soft bokeh motes, fluttering snow, and rotating 6-pointed crystals that respond to cursor breeze and burst on click/tap.
- **Fast Static Serving**: Zero frameworks, zero build step, ~280 KB total image assets.
- **Controls & Shortcuts**:
  - `Space` — Pause / Resume
  - `R` — Replay
  - `F` — Show Full Letter
  - `S` — Cycle Snow (`Snow` / `Flurry` / `Off`)
  - `L` — Toggle Fairy Lights
  - Share button copies or opens the native share sheet

## Local Preview

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.
