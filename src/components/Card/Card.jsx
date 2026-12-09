import Badge from '../Badge/Badge'

const bordas = {
  green: 'border-t-emerald-700',
  orange: 'border-t-orange-600',
  violet: 'border-t-violet-600',
}

export default function Card({ titulo, descricao, exemplo, categoria, variant = 'green' }) {
  return (
    <article className={`flex min-w-0 flex-col rounded-lg border border-stone-200 border-t-4 bg-white p-6 ${bordas[variant]}`}>
      {categoria && <Badge variant={variant}>{categoria}</Badge>}
      <h3 className="mb-2 mt-4 font-display text-4xl tracking-tight">{titulo}</h3>
      <p className="mb-5 grow text-sm leading-6 text-stone-700">{descricao}</p>
      {exemplo && (
        <pre className="overflow-x-auto rounded-md bg-stone-100 p-3 text-xs leading-5 text-stone-800">
          <code>{exemplo}</code>
        </pre>
      )}
    </article>
  )
}
