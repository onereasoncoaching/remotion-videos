# remotion-videos

Instagram Reels (1080x1920, 9:16) built with [Remotion](https://www.remotion.dev).

## Commands

**Install dependencies**

```console
npm i
```

**Start the preview studio**

```console
npm run dev
```

**Render the video**

```console
npm run render
```

This renders the `FitnessReel` composition (defined in `src/Root.tsx`) to `out/FitnessReel.mp4`.

**Upgrade Remotion**

```console
npm run upgrade
```

## Project structure

- `src/Root.tsx` — registers compositions. `FitnessReel` is the premium fitness-coaching template, 1080x1920 at 30fps, with its `defaultProps`.
- `src/FitnessReel.tsx` — assembles the three scenes (hook, B-roll + captions, CTA) with cinematic fade transitions via `@remotion/transitions`.
- `src/reel/` — the template's building blocks:
  - `HookScene.tsx` — opening title card (bold white text, gold keyword highlights, gold corner frame).
  - `BRollScene.tsx` — fills with your footage via the `brollSrc` prop (video or image), or a placeholder if omitted; includes a slow Ken Burns zoom and a bottom scrim for caption legibility.
  - `AnimatedCaptions.tsx` — word-by-word animated captions, timed from the `captions` prop.
  - `CtaScene.tsx` — outro CTA with a pulsing gold button and your handle.
  - `HighlightedText.tsx` — shared helper: wrap words in `**double asterisks**` anywhere in `hook`, caption `text`, or `ctaHeadline` to render them in gold.
  - `theme.ts` — the black / white / gold color palette used throughout.
- `remotion.config.ts` — CLI/render defaults (used by `npm run dev` / `npm run render`, not by the Node.js APIs).

### Customizing the reel

Edit `fitnessReelDefaultProps` in `src/Root.tsx`:

- `hook` — opening headline (`\n` for a line break, `**word**` for gold).
- `captions` — array of `{ text, durationInFrames }` cues shown one at a time over the B-roll; the composition's total length is derived automatically from these.
- `brollSrc` — path/URL to your video or image for the middle section; leave unset to see the placeholder slot.
- `ctaHeadline`, `ctaSubtext`, `handle`, `brandName` — outro and branding text.

## Docs

Get started with Remotion by reading the [fundamentals page](https://www.remotion.dev/docs/the-fundamentals).
