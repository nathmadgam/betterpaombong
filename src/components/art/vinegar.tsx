/*
 * Parts of the line drawings, standing on (x, y). The drawing they are put in
 * sets --art-ground to its background, so that a part hides what is behind it.
 */

/** A clay jar with a cloth tied over its mouth, for fermenting vinegar. */
export function Jar({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M-19 0C-38-12-43-38-35-56C-31-66-19-69-17-77H17C19-69 31-66 35-56C43-38 38-12 19 0Z"
        fill="var(--art-ground)"
      />
      <path
        d="M-24-70C-22-84-14-92 0-92C14-92 22-84 24-70L17-75L11-68L4-75L-3-68L-10-75L-17-68Z"
        fill="var(--art-ground)"
      />
      <path d="M-18-79Q0-74 18-79M18-79L27-82M18-79L26-74" />
      <path d="M-29-40Q-31-28-25-17M-21-43Q-23-34-20-26" opacity="0.7" />
    </g>
  );
}

/** A bamboo tube, which is what the sap of the nipa is gathered in. */
export function Tube({
  x,
  y,
  height,
  tilt,
}: {
  x: number;
  y: number;
  height: number;
  tilt: number;
}) {
  const joint = (share: number) => {
    const at = -Math.round(height * share);
    return `M-7 ${at}Q0 ${at + 3} 7 ${at}`;
  };
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
      <path
        d={`M-7 0V${-height}A7 2.6 0 0 1 7 ${-height}V0A7 2.6 0 0 1-7 0Z`}
        fill="var(--art-ground)"
      />
      <path
        d={`M-7 ${-height}A7 2.6 0 0 0 7 ${-height}${joint(0.36)}${joint(0.7)}`}
      />
    </g>
  );
}
