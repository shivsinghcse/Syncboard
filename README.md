# SyncBoard

A whiteboard / paint app built with React and Canvas API.
Draw with mouse, touch, or pen, change color and pen size, erase, clear, undo/redo, and export as PNG.

**Live Demo**: https://syncboardapp.vercel.app/

## Screenshot

![SyncBoard](./public/syncboard.png)

## Features

- Free draw with mouse and touch support
- Pen tool and proper eraser that removes pixels instead of painting white
- Single-click dot drawing with mouse and touch
- Custom pen and eraser cursors
- 16-color palette
- Line width slider (1-30)
- Undo and Redo with keyboard shortcuts: Undo (Ctrl+Z), Redo (Ctrl+Y)
- Drawing is preserved on window resize
- Clear board
- Export drawing as PNG
- Responsive toolbar: bottom on mobile, left on desktop

## Tech Stack

- React
- Vite
- Tailwind CSS
- Canvas API
- Lucide React Icons

## Versions

- v1.0.0 - Free draw, color, clear, pen/eraser
- v1.1.0 - Touch support
- v1.2.0 - Pen size, color palette, export PNG
- v1.3.0 - Undo/Redo with keyboard shortcuts, resize-safe drawing
- v1.4.0 - Proper eraser, single dot fix, live dot, custom cursors

## Run Locally

```bash
npm install
npm run dev

```

## Roadmap

- [x] Proper eraser
- [ ] Pointer Events with pen pressure
- [ ] Shapes tool: line, rectangle, circle, arrow
- [ ] Background color, grid, and brush opacity
- [ ] Save drawing with localStorage and gallery
- [ ] Text tool and image upload
- [ ] Fill bucket
- [ ] useCanvas custom hook refactor
- [ ] TypeScript migration
- [ ] Tests
- [ ] Zoom and pan
- [ ] Layers and selection tool
- [ ] Real-time collaboration

## What I Learned

- useRef for drawing state without re-render
- Caching getBoundingClientRect for performance
- Lifting state up and component split
- Stale closure and useEffect cleanup
- Touch events with preventDefault and passive false
- Immutable state updates with slice and spread, and why direct mutation breaks React rendering
- Redraw pattern: storing strokes as data and rebuilding the canvas from that data
- Derived state: calculating disabled button state instead of storing it in useState
- Functional updates and ref timing: capturing a value before resetting the ref
- Canvas composite operations: `destination-out` erases pixels, `source-over` draws normally, and the mode must be reset after erasing
- A single point has no line length, so a dot must be drawn as a filled circle with `arc`
- Cursor hotspot decides which pixel of the cursor image is the real click point