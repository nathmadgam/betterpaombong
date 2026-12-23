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

type Point = [x: number, y: number];

/**
 * One nipa palm frond as a solid shape, for scenes made of flat colour: a
 * tapering stem from `base` to `tip`, pulled towards `bend`, with a blade on
 * each side at every step.
 */
export function solidFrond(base: Point, bend: Point, tip: Point) {
  const n = (value: number) => Math.round(value * 10) / 10;
  const length = Math.hypot(tip[0] - base[0], tip[1] - base[1]);
  const stem = length * 0.012 + 0.8;

  let path =
    `M${n(base[0] - stem)} ${base[1]}Q${n(bend[0] - stem)} ${n(bend[1])} ${tip[0]} ${tip[1]}` +
    `Q${n(bend[0] + stem)} ${n(bend[1])} ${n(base[0] + stem)} ${base[1]}Z`;

  const blades = Math.round(length / 7);
  for (let i = 0; i < blades; i++) {
    const t = 0.24 + (0.75 * i) / (blades - 1);
    const s = 1 - t;
    const x = s * s * base[0] + 2 * s * t * bend[0] + t * t * tip[0];
    const y = s * s * base[1] + 2 * s * t * bend[1] + t * t * tip[1];
    const direction = Math.atan2(
      s * (bend[1] - base[1]) + t * (tip[1] - bend[1]),
      s * (bend[0] - base[0]) + t * (tip[0] - bend[0])
    );
    const size = length * (0.1 + 0.24 * Math.sin(Math.PI * t * 0.92));
    const half = 1 + length * 0.007;
    const ax = Math.cos(direction) * half;
    const ay = Math.sin(direction) * half;
    for (const side of [-0.72, 0.72]) {
      const dx = Math.cos(direction + side) * size;
      const dy = Math.sin(direction + side) * size;
      const endX = n(x + dx);
      const endY = n(y + dy + size * 0.3);
      path +=
        `M${n(x - ax)} ${n(y - ay)}Q${n(x + dx * 0.55 - ax)} ${n(y + dy * 0.55 - ay)} ${endX} ${endY}` +
        `Q${n(x + dx * 0.55 + ax)} ${n(y + dy * 0.55 + ay)} ${n(x + ax)} ${n(y + ay)}Z`;
    }
  }
  return path;
}
