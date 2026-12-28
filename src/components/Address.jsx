import './Address.css'

// Endereço escrito + atalho pro Google Maps (abre o app no celular).
export default function Address({ a }) {
  return (
    <address className="addr">
      <p>
        <b>{a.line}</b>
        <span>{a.city}</span>
      </p>
      <a href={a.map} target="_blank" rel="noreferrer">abrir no Google Maps</a>
    </address>
  )
}
