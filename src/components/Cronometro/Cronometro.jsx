import { useEffect, useState } from 'react'

export default function Cronometro() {
  const [segundos, setSegundos] = useState(0)

  useEffect(() => {
    const inicio = performance.now()
    const intervalo = window.setInterval(() => {
      setSegundos(Math.floor((performance.now() - inicio) / 1000))
    }, 1000)
    return () => window.clearInterval(intervalo)
  }, [])

  const minutos = String(Math.floor(segundos / 60)).padStart(2, '0')
  const resto = String(segundos % 60).padStart(2, '0')

  return (
    <div className="text-right">
      <span className="block text-xs text-stone-600">Tempo na página</span>
      <span role="timer" aria-label="Tempo na página" className="font-mono text-sm tabular-nums">
        {minutos}:{resto}
      </span>
    </div>
  )
}
