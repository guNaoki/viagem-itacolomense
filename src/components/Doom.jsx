// Doom, o mascote do site, boiando devagar (CSS @keyframes)
export default function Doom({ caption, className = '' }) {
  return (
    <figure className={`doom ${className}`} aria-hidden="true">
      <img src="/img/doom.webp" alt="" decoding="async" width="640" height="640" />
      <figcaption className="hand">{caption}</figcaption>
    </figure>
  )
}
