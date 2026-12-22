/**
 * The outline of one nipa palm frond, as an SVG path: a stem that rises from
 * (x, y) and bends over, with leaflets along both sides. `lean` runs from -1,
 * far left, to 1, far right.
 */
export function frond(x: number, y: number, length: number, lean: number) {
  const tip = {
    x: x + length * lean,
    y: y - length * Math.sqrt(1 - 0.85 * lean * lean),
  };
  const bend = { x: x + length * lean * 0.2, y: y - length * 0.7 };
  const n = (value: number) => Math.round(value * 10) / 10;

  let path = `M${x} ${y}Q${n(bend.x)} ${n(bend.y)} ${n(tip.x)} ${n(tip.y)}`;

  const leaflets = Math.round(length / 13);
  for (let i = 0; i < leaflets; i++) {
    const t = 0.3 + (0.68 * i) / (leaflets - 1);
    const s = 1 - t;
    const px = s * s * x + 2 * s * t * bend.x + t * t * tip.x;
    const py = s * s * y + 2 * s * t * bend.y + t * t * tip.y;
    const direction = Math.atan2(
      s * (bend.y - y) + t * (tip.y - bend.y),
      s * (bend.x - x) + t * (tip.x - bend.x)
    );
    // Longest at the middle of the frond, short at the tip
    const size = length * 0.27 * Math.sin(Math.PI * (0.94 * t)) + 5;
    for (const side of [-0.6, 0.6]) {
      const dx = Math.cos(direction + side) * size;
      const dy = Math.sin(direction + side) * size;
      path += `M${n(px)} ${n(py)}q${n(dx * 0.6)} ${n(dy * 0.6)} ${n(dx)} ${n(dy + size * 0.24)}`;
    }
  }
  return path;
}
