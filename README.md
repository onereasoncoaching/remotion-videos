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

This renders the `InstagramReel` composition (defined in `src/Root.tsx`) to `out/InstagramReel.mp4`.

**Upgrade Remotion**

```console
npm run upgrade
```

## Project structure

- `src/Root.tsx` — registers all compositions. The main one, `InstagramReel`, is set to 1080x1920 at 30fps.
- `src/InstagramReel.tsx` — the composition component. Edit this (or add new components) to build your reel.
- `remotion.config.ts` — CLI/render defaults (used by `npm run dev` / `npm run render`, not by the Node.js APIs).

## Docs

Get started with Remotion by reading the [fundamentals page](https://www.remotion.dev/docs/the-fundamentals).
