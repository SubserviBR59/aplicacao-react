const variantes = {
  success: { titulo: 'Sucesso', cores: 'border-emerald-300 bg-emerald-50 text-emerald-900' },
  error: { titulo: 'Erro', cores: 'border-red-300 bg-red-50 text-red-900' },
  warning: { titulo: 'Atenção', cores: 'border-amber-300 bg-amber-50 text-amber-900' },
}

export default function Alert({ variant = 'success', children, id }) {
  const { titulo, cores } = variantes[variant]
  return (
    <p id={id} role={variant === 'error' ? 'alert' : 'status'}
      className={`rounded-md border px-4 py-3 text-sm ${cores}`}>
      <strong>{titulo}.</strong> {children}
    </p>
  )
}
