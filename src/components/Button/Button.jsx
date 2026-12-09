const estilos = {
  primary: 'bg-emerald-900 text-white hover:bg-emerald-800',
  danger: 'border border-red-300 bg-white text-red-800 hover:bg-red-50',
}

export default function Button({ variant = 'primary', type = 'button', children, ...props }) {
  return (
    <button
      type={type}
      className={`rounded-md px-4 py-2.5 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${estilos[variant]}`}
      {...props}
    >
      {children}
    </button>
  )
}
