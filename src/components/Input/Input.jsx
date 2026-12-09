import { useId } from 'react'

const estilos = {
  default: 'border-stone-400 focus:border-emerald-800 focus:ring-emerald-800',
  error: 'border-red-600 focus:border-red-700 focus:ring-red-700',
  warning: 'border-amber-600 focus:border-amber-700 focus:ring-amber-700',
}

export default function Input({ label, id, variant = 'default', ...props }) {
  const idGerado = useId()
  const campoId = id ?? idGerado
  return (
    <div className="grid gap-2">
      <label htmlFor={campoId} className="text-sm font-semibold">{label}</label>
      <input
        id={campoId}
        aria-invalid={variant === 'error' || variant === 'warning'}
        className={`w-full rounded-md border bg-white px-3 py-2.5 text-base outline-none focus:ring-1 ${estilos[variant]}`}
        {...props}
      />
    </div>
  )
}
