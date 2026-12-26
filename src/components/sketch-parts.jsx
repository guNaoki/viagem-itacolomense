// Peças dos desenhos em camadas (ver Sketch.jsx e o fogão em Romance.jsx)
export const INK = '#1c1917'
export const C = {
  paper: '#fffdf7', cream: '#fbe9c3', green: '#34b98a', deep: '#0b7f5c', mint: '#a9e3cd',
  water: '#6fd0d6', foam: '#d9f5f4', gold: '#fbbf24', sun: '#f59e0b', coral: '#f4793b', red: '#dc4a2d',
  wood: '#d89255', bark: '#9a5b30', brick: '#e39a6c', night: '#3b332e',
}

export const K = ({ w = 3.2, ...p }) => <path className="k" pathLength="1" fill="none" stroke={INK} strokeWidth={w} {...p} />
export const L = ({ w = 1.8, ...p }) => <path className="x" fill="none" stroke={INK} strokeWidth={w} {...p} />
export const F = (p) => <path className="x" {...p} />
export const Shade = (p) => <path className="x" fill={INK} opacity="0.16" {...p} />
export const Glow = ({ w = 3, ...p }) => <path className="x" fill="none" stroke={C.paper} strokeWidth={w} opacity="0.85" {...p} />
// círculo como caminho (assim ele também se desenha)
export const ring = (x, y, r, ry = r) => `M${x - r} ${y}a${r} ${ry} 0 1 1 ${2 * r} 0a${r} ${ry} 0 1 1 ${-2 * r} 0Z`

// mancha de tinta solta atrás de cada desenho
export const Blob = ({ d, c = C.gold }) => <path className="x" fill={c} opacity="0.3" d={d} />
