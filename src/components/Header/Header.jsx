export default function Header({ titulo }) {
  return (
    <header>
      <div className="masthead">
        <span className="brand"><b aria-hidden="true">{'{ }'}</b> Caderno de código</span>
        <a href="#pratica">Ir para a prática ↓</a>
      </div>
      <h1>{titulo}<span aria-hidden="true">.</span></h1>
      <p className="intro">Explore três conceitos do React e monte sua própria lista de estudos.</p>
    </header>
  )
}
