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

// Where each cluster sits on the page, as a share of the page height.
const placements = [
  { m: 'ring', top: '3%', left: '-3%', scale: 1.1, rotate: -12, delay: 0 },
  { m: 'chain', top: '9%', right: '-2%', scale: 1, rotate: 18, delay: 2 },
  { m: 'branch', top: '27%', left: '4%', scale: 0.8, rotate: 30, delay: 4 },
  { m: 'ring', top: '38%', right: '1%', scale: 0.85, rotate: 8, delay: 1 },
  { m: 'chain', top: '55%', left: '-4%', scale: 1.05, rotate: -20, delay: 3 },
  { m: 'branch', top: '67%', right: '5%', scale: 1, rotate: -15, delay: 5 },
  { m: 'ring', top: '82%', left: '2%', scale: 0.9, rotate: 22, delay: 2 },
  { m: 'chain', top: '90%', right: '-3%', scale: 0.9, rotate: -6, delay: 0 },
];

function offset([x1, y1], [x2, y2], d) {
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  return [(-(y2 - y1) / len) * d, ((x2 - x1) / len) * d];
}

function Molecule({ m }) {
  const { size, atoms, bonds, double } = molecules[m];
  const isDouble = (a, b) => double.some(([p, q]) => (p === a && q === b) || (p === b && q === a));
  return (
    <svg viewBox={`-10 -10 ${size[0] + 20} ${size[1] + 20}`} width={size[0]} height={size[1]} fill='none'>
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
  return (
    <div aria-hidden='true' className='pointer-events-none absolute inset-0 overflow-hidden text-accent'>
      {placements.map(({ m, delay, scale, rotate, ...pos }, i) => (
        <div
          key={i}
          className='bond-float absolute opacity-[0.07]'
          style={{ ...pos, animationDelay: `${-delay}s`, '--r': `${rotate}deg`, '--s': scale }}
        >
          <Molecule m={m} />
        </div>
      ))}
    </div>
  );
}
