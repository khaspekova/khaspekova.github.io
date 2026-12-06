import classes from "@/styles/PalettePuzzle.module.css";

// The colour palette on the Design System card (Figma 178:46485). The tiles
// start scattered around the card, partly outside it; when the card is
// hovered they fly into place like puzzle pieces and get their real colours
// (before that they are blended with the background, luminosity as in Figma).
// Sizes are in px of the 880×570 card and turned into cqw, so the palette
// scales with the card.

interface Tile {
  name: string;
  hex: string;
  shade: string;
  /** dark text on light tiles */
  dark?: boolean;
  /** the tall tile that fills the rest of the column */
  grow?: boolean;
}

const COLUMNS: Tile[][] = [
  [
    { name: "Red", hex: "910F08", shade: "500" },
    { name: "Red Base", hex: "E40D00", shade: "400", grow: true },
    { name: "Red", hex: "F7756E", shade: "300", dark: true },
    { name: "Red", hex: "FBBAB6", shade: "200", dark: true },
    { name: "Red", hex: "FFE7E5", shade: "100", dark: true },
  ],
  [
    { name: "Green", hex: "0A5C11", shade: "500" },
    { name: "Green Base", hex: "0E8A17", shade: "400", grow: true },
    { name: "Green", hex: "40BF4A", shade: "300", dark: true },
    { name: "Green", hex: "ADEBB3", shade: "200", dark: true },
    { name: "Green", hex: "E9FBEB", shade: "100", dark: true },
  ],
  [
    { name: "Blue", hex: "104293", shade: "500" },
    { name: "Blue Base", hex: "2E73E2", shade: "400", grow: true },
    { name: "Blue", hex: "86B2F9", shade: "300", dark: true },
    { name: "Blue", hex: "CFE0FC", shade: "200", dark: true },
    { name: "Blue", hex: "E5EFFF", shade: "100", dark: true },
  ],
  [
    { name: "Black", hex: "101010", shade: "100", grow: true },
    { name: "Grey", hex: "4D4D4D", shade: "700" },
    { name: "Grey", hex: "797676", shade: "600" },
  ],
  [
    { name: "Grey", hex: "A1A0A0", shade: "500", dark: true },
    { name: "Grey", hex: "BFBEBE", shade: "400", dark: true },
    { name: "Grey", hex: "D7D6D6", shade: "300", dark: true },
    { name: "Grey", hex: "EBEBEB", shade: "200", dark: true, grow: true },
    { name: "Grey", hex: "F7F7F7", shade: "100", dark: true },
    { name: "White", hex: "FFFFFF", shade: "000", dark: true },
  ],
];

// palette box in the card and the tile grid (Figma px)
const CARD_W = 880;
const LEFT = 139;
const TOP = 83.29;
const COL_W = 118.103;
const COL_GAP = 2;
const ROW_GAP = 3;
const COL_H = 403.423;
const TILE_H = 45;

const cqw = (px: number) => `${((px / CARD_W) * 100).toFixed(3)}cqw`;

// the same "random" scatter on every render (and on the server)
function random(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

interface Placed extends Tile {
  x: number;
  y: number;
  h: number;
}

function layout(): Placed[] {
  const tiles: Placed[] = [];
  COLUMNS.forEach((col, c) => {
    const fixed = col.filter((t) => !t.grow).length * TILE_H;
    const growH = COL_H - fixed - (col.length - 1) * ROW_GAP;
    let y = TOP;
    for (const t of col) {
      const h = t.grow ? growH : TILE_H;
      tiles.push({ ...t, x: LEFT + c * (COL_W + COL_GAP), y, h });
      y += h + ROW_GAP;
    }
  });
  return tiles;
}

const TILES = layout();
const CENTER_X = LEFT + (5 * COL_W + 4 * COL_GAP) / 2;
const CENTER_Y = TOP + COL_H / 2;

export default function PalettePuzzle() {
  return (
    <div className={classes.palette} aria-hidden="true">
      {TILES.map((t, i) => {
        // push each tile away from the middle, towards and past the edges
        const dx = t.x + COL_W / 2 - CENTER_X;
        const dy = t.y + t.h / 2 - CENTER_Y;
        const push = 0.35 + random(i + 1) * 0.45;
        const moveX = dx * push + (random(i + 11) - 0.5) * 140;
        const moveY = dy * push + (random(i + 21) - 0.5) * 160;
        const turn = (random(i + 31) - 0.5) * 40;
        return (
          <div
            key={`${t.name}-${t.shade}`}
            className={`${classes.tile} ${t.dark ? classes.dark : ""}`}
            style={
              {
                left: cqw(t.x),
                top: cqw(t.y),
                width: cqw(COL_W),
                height: cqw(t.h),
                backgroundColor: `#${t.hex}`,
                "--scatter": `translate(${cqw(moveX)}, ${cqw(moveY)}) rotate(${turn.toFixed(1)}deg)`,
                "--delay": `${(random(i + 41) * 180).toFixed(0)}ms`,
              } as React.CSSProperties
            }
          >
            <span className={classes.top}>
              <span>{t.name}</span>
              <span>{t.hex}</span>
            </span>
            <span className={classes.shade}>{t.shade}</span>
          </div>
        );
      })}
    </div>
  );
}
