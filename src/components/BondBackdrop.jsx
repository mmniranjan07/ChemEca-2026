import React, { useEffect, useRef, useState } from 'react';

// Decorative molecule clusters for page backgrounds, styled after the
// bonded "atoms" in the ChemEca logo. Purely visual: hidden from screen readers.

const molecules = {
  // Hexagonal ring with two side groups
  ring: {
    size: [220, 220],
    atoms: [
      [110, 40, 13], [170, 75, 11], [170, 145, 13], [110, 180, 11], [50, 145, 13], [50, 75, 11],
      [110, 4, 6], [205, 180, 8],
    ],
    bonds: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 6], [2, 7]],
    double: [[1, 2], [3, 4], [5, 0]],
  },
  // Wavy chain of atoms that shrink along the chain, like the logo's arc
  chain: {
    size: [260, 150],
    atoms: [[22, 110, 16], [72, 62, 13], [124, 96, 11], [172, 48, 9], [214, 80, 7], [244, 40, 5], [96, 130, 6]],
    bonds: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [2, 6]],
    double: [[1, 2]],
  },
  // Small branched cluster
  branch: {
    size: [170, 170],
    atoms: [[85, 85, 15], [30, 40, 9], [145, 45, 10], [120, 145, 8], [35, 140, 6]],
    bonds: [[0, 1], [0, 2], [0, 3], [0, 4]],
    double: [[0, 2]],
  },
};

// Molecules are spaced down the page at a steady interval, alternating sides,
// so short and long pages get the same density.
const SPACING = 360;
const kinds = ['ring', 'chain', 'branch', 'chain', 'ring', 'branch'];
const rotations = [-12, 18, 30, 8, -20, -15, 22, -6];
const scales = [1, 0.8, 0.7, 0.9, 0.75];
const edges = ['-2%', '3%', '0%', '5%', '1%'];

function placementsFor(height) {
  const count = Math.max(3, Math.floor((height - 120) / SPACING));
  const list = [];
  for (let i = 0; i < count; i += 1) {
    const top = 40 + i * SPACING + ((i * 137) % 120);
    list.push({
      m: kinds[i % kinds.length],
      top,
      side: i % 2 ? 'right' : 'left',
      edge: edges[i % edges.length],
      rotate: rotations[i % rotations.length],
      scale: scales[i % scales.length],
      delay: (i * 1.7) % 6,
    });
    // Every third row also gets a small molecule on the other side
    if (i % 3 === 1) {
      list.push({
        m: 'branch',
        top: top + 170,
        side: i % 2 ? 'left' : 'right',
        edge: edges[(i + 2) % edges.length],
        rotate: rotations[(i + 3) % rotations.length],
        scale: 0.6,
        delay: (i * 2.3) % 6,
      });
    }
  }
  return list;
}

function offset([x1, y1], [x2, y2], d) {
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  return [(-(y2 - y1) / len) * d, ((x2 - x1) / len) * d];
}

function Molecule({ m }) {
  const { size, atoms, bonds, double } = molecules[m];
  const isDouble = (a, b) => double.some(([p, q]) => (p === a && q === b) || (p === b && q === a));
  return (
    <svg
      viewBox={`-10 -10 ${size[0] + 20} ${size[1] + 20}`}
      className='bond-mol h-auto'
      style={{ '--w': size[0] }}
      fill='none'
    >
      <g stroke='currentColor' strokeWidth='3' strokeLinecap='round'>
        {bonds.map(([a, b]) => {
          const p = atoms[a], q = atoms[b];
          if (!isDouble(a, b)) return <line key={`${a}-${b}`} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} />;
          const [dx, dy] = offset(p, q, 4);
          return (
            <g key={`${a}-${b}`}>
              <line x1={p[0] + dx} y1={p[1] + dy} x2={q[0] + dx} y2={q[1] + dy} />
              <line x1={p[0] - dx} y1={p[1] - dy} x2={q[0] - dx} y2={q[1] - dy} />
            </g>
          );
        })}
      </g>
      {atoms.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill='currentColor' />
      ))}
    </svg>
  );
}

export default function BondBackdrop() {
  const ref = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new ResizeObserver(([entry]) => setHeight(Math.round(entry.contentRect.height)));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden='true' className='pointer-events-none absolute inset-0 overflow-hidden text-accent'>
      {height > 0 &&
        placementsFor(height).map(({ m, top, side, edge, rotate, scale, delay }, i) => (
          <div
            key={i}
            className='bond-float absolute opacity-[0.09]'
            style={{ top, [side]: edge, animationDelay: `${-delay}s`, '--r': `${rotate}deg`, '--s': scale }}
          >
            <Molecule m={m} />
          </div>
        ))}
    </div>
  );
}
