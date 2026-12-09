export default function Header({ titulo }) {
  return (
    <header>
      <div className="flex items-center justify-between gap-3 border-b border-stone-300 py-5 text-sm">
        <span className="flex items-center gap-2 font-semibold">
          <b aria-hidden="true" className="rounded bg-emerald-900 px-2 py-1 font-mono text-white">{'{ }'}</b>
          Caderno de código
        </span>
        <a href="#pratica" className="text-emerald-900 underline underline-offset-4">Ir para a prática ↓</a>
      </div>
      <h1 className="mt-10 font-display text-6xl tracking-tighter sm:mt-14 sm:text-8xl">
        {titulo}<span className="text-orange-700" aria-hidden="true">.</span>
      </h1>
      <p className="mb-10 mt-3 text-lg text-stone-600">Explore três conceitos do React e monte sua própria lista de estudos.</p>
    </header>
  )
}
