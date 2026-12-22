import { useEffect, useRef, useState } from "react";

// Load the merged reader module unchanged so both experiences use the same boundaries.
type Sheet = {
  fill: (x:number,y:number,color:string) => boolean;
  undo: () => boolean;
  clear: () => boolean;
  canUndo: boolean;
};
const enginePath = "/activities/book1/reader/engine.mjs";

const colors = [
  ["Red", "#E13239"], ["Orange", "#FF8B35"], ["Yellow", "#FFDF51"],
  ["Grass Green", "#55B64D"], ["Sky Blue", "#64C8F3"], ["Royal Blue", "#2467D5"],
  ["Purple", "#A36AE2"], ["Pink", "#F2A9CA"], ["Brown", "#A36C43"],
  ["Tan", "#F2C693"], ["Silver", "#C7C7D1"], ["White", "#FFFFFF"]
] as const;


export function DigitalColoring({ pageIndex, pageTitle, onClose }: {
  pageIndex: number; pageTitle: string; onClose: () => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const sheet = useRef<Sheet | null>(null);
  const [ready, setReady] = useState(false);
  const [undoCount, setUndoCount] = useState(0);
  const [color, setColor] = useState<string>("#E13239");
  const [status, setStatus] = useState("Loading your coloring page...");
  const [cursor, setCursor] = useState({x: 40, y: 40});
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const [dimensions, setDimensions] = useState({width: 1, height: 1});

  useEffect(() => {
    let cancelled = false;
    setReady(false);
    setUndoCount(0);
    const target = canvas.current;
    if (!target) return;
    import(/* @vite-ignore */ enginePath).then(async ({openSheet}) => {
      if (cancelled) return;
      const opened: Sheet = await openSheet(target, pageIndex + 1);
      if (cancelled) return;
      sheet.current = opened;
      setDimensions({width:target.width, height:target.height});
      setCursor({x: Math.floor(target.width / 2), y: Math.floor(target.height / 2)});
      setReady(true);
      setStatus("Choose a color, then tap an open space in the picture.");
    }).catch(() => {
      if (!cancelled) setStatus("This coloring page couldn't open. Try another page.");
    });
    return () => { cancelled = true; sheet.current = null; };
  }, [pageIndex]);

  function colorAt(x: number, y: number) {
    if (!sheet.current || !canvas.current || !ready) return;
    const target = canvas.current;
    const rect = target.getBoundingClientRect();
    const changed = sheet.current.fill(
      rect.left + (x + 0.5) * rect.width / target.width,
      rect.top + (y + 0.5) * rect.height / target.height,
      color
    );
    setUndoCount(Number(sheet.current.canUndo));
    setStatus(changed ? "Choose another space or try a new color." : "Tap inside a shape or choose another color.");
  }
  function reset() {
    if (!sheet.current?.clear()) return;
    setUndoCount(Number(sheet.current.canUndo));
    setStatus("Page reset. Pick a color and start again.");
  }
  function undo() {
    if (!sheet.current?.undo()) return;
    setUndoCount(Number(sheet.current.canUndo));
    setStatus("Last change undone.");
  }
  function saveArtwork() {
    if (!ready || !canvas.current) return;
    canvas.current.toBlob(blob => {
      if (!blob) {setStatus("Unable to save. Please try again."); return;}
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `DC-Book1-Coloring-Page-${pageIndex + 1}.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 3000);
      setStatus("Artwork saved to this device. No picture was uploaded.");
    }, "image/png");
  }
  function moveCursor(dx: number, dy: number) {
    setCursor(point => ({
      x: Math.max(0, Math.min(dimensions.width - 1, point.x + dx)),
      y: Math.max(0, Math.min(dimensions.height - 1, point.y + dy))
    }));
  }
  return <section id="dc-digital-coloring" className="dc-digital-coloring" aria-labelledby="dc-coloring-game-title">
    <div className="dc-coloring-game-head">
      <div>
        <p className="eyebrow red">Creative Adventure • Book #1</p>
        <h3 id="dc-coloring-game-title">Color It Digitally!</h3>
        <p>{pageTitle} · Choose a color, then tap a space to fill it. The original printable remains unchanged.</p>
      </div>
      <button className="secondary-button" type="button" onClick={onClose}>Close Coloring</button>
    </div>
    <div className="dc-coloring-palette" role="group" aria-label="Choose a coloring paint">
      {colors.map(([label, value]) => (
        <button key={value} className={value === color ? "dc-color-swatch selected" : "dc-color-swatch"}
          type="button" style={{backgroundColor:value}} onClick={() => setColor(value)}
          aria-label={`Choose ${label}`} aria-pressed={color === value} title={label}>
          {color === value && <span aria-hidden="true">✓</span>}
        </button>
      ))}
    </div>
    <div className="dc-coloring-tools">
      <span>Selected color: <strong>{colors.find(([,value]) => value === color)?.[0]}</strong></span>
      <button className="secondary-button" type="button" onClick={undo} disabled={!ready || !undoCount}>Undo</button>
      <button className="secondary-button" type="button" onClick={reset} disabled={!ready}>Reset Page</button>
      <button className="primary-button" type="button" onClick={saveArtwork} disabled={!ready}>Save to This Device</button>
    </div>
    <div className="dc-coloring-canvas-wrap">
      <canvas ref={canvas} className="dc-coloring-canvas" tabIndex={0}
        role="img" aria-label={`Digital coloring picture: ${pageTitle}. Use touch or mouse to fill spaces. Keyboard: arrow keys move the cursor, Enter or Space fills a region.`}
        onFocus={() => setKeyboardFocus(true)} onBlur={() => setKeyboardFocus(false)}
        onPointerDown={event => {
          if (!ready) return;
          event.preventDefault();
          const rect = event.currentTarget.getBoundingClientRect();
          const x = Math.max(0,Math.min(dimensions.width-1,Math.floor((event.clientX - rect.left) / rect.width * dimensions.width)));
          const y = Math.max(0,Math.min(dimensions.height-1,Math.floor((event.clientY - rect.top) / rect.height * dimensions.height)));
          setCursor({x,y});
          colorAt(x,y);
        }}
        onKeyDown={event => {
          const movements: Record<string,[number,number]> = {
            ArrowLeft:[-32,0],ArrowRight:[32,0],ArrowUp:[0,-32],ArrowDown:[0,32]
          };
          if (movements[event.key]) {
            event.preventDefault();
            moveCursor(...movements[event.key]);
          } else if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            colorAt(cursor.x, cursor.y);
          }
        }}/>
      {keyboardFocus && ready && <span className="dc-coloring-cursor" aria-hidden="true"
        style={{left:`${cursor.x / dimensions.width * 100}%`,top:`${cursor.y / dimensions.height * 100}%`}} />}
    </div>
    <p className="dc-coloring-status" role="status">{status}</p>
    <p className="dc-coloring-help">Practice mode. Your colors stay on this screen unless you save a PNG to your device. They are not uploaded, shared, or awarded XP. Parents and guardians can still print the unchanged original PDF.</p>
  </section>;
}
