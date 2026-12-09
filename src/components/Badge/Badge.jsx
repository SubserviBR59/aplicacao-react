const estilos = {
  green: 'bg-emerald-100 text-emerald-900',
  orange: 'bg-orange-100 text-orange-900',
  violet: 'bg-violet-100 text-violet-900',
}

export default function Badge({ variant = 'green', children }) {
  return (
    <span className={`inline-flex w-fit rounded-full px-2.5 py-1 text-xs font-semibold ${estilos[variant]}`}>
      {children}
    </span>
  )
}
