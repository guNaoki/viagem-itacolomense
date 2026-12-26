// Peças dos desenhos em camadas (ver Sketch.jsx e o fogão em Romance.jsx)
export const INK = '#1c1917'
export const C = {
  paper: '#fffdf7', cream: '#fbe9c3', green: '#86cfae', deep: '#4f9f82', mint: '#c9ebdc',
  water: '#a5dde0', foam: '#e6f7f6', gold: '#fad98a', sun: '#f3bd6a', coral: '#f3a98a', red: '#e58d7b',
  wood: '#e3b98f', bark: '#b98a68', brick: '#eebd9f', night: '#5a4f48',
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
