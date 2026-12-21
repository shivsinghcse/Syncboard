# SyncBoard

A whiteboard / paint app built with React and Canvas API.
Draw with mouse, touch, PenPad, change color and pen size, erase, clear, and export as PNG.

**Live Demo**: https://syncboardapp.vercel.app/

## Screenshot

![SyncBoard Export](./public/syncboard.png)

## Features

- Free draw with mouse and touch support
- Pen and eraser tool
- 16-color palette
- Line width slider (1-30)
- Clear board
- Export drawing as PNG
- Responsive toolbar: bottom on mobile, left on desktop

## Tech Stack

- React
- Vite
- Tailwind CSS
- Canvas API
- Lucide React Icon

## Versions

- v1.0.0 - Free draw, color, clear, pen/eraser
- v1.1.0 - Touch support
- v1.2.0 - Pen size, color palette, export PNG

## Run Locally

```bash
npm install
npm run dev


## Roadmap

- [ ] Undo / Redo
- [ ] Proper eraser with destination-out
- [ ] Pointer Events with pen pressure
- [ ] TypeScript and tests

## What I Learned

- useRef for drawing state without re-render
- Caching getBoundingClientRect for performance
- Lifting state up and component split
- Stale closure and useEffect cleanup
- Touch events with preventDefault and passive false