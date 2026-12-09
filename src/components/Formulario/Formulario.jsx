import { useState } from 'react'
import Button from '../Button/Button'
import Input from '../Input/Input'
import Alert from '../Alert/Alert'

export default function Formulario({ onAdicionar }) {
  const [texto, setTexto] = useState('')
  const [erro, setErro] = useState('')

  function enviar(evento) {
    evento.preventDefault()
    const titulo = texto.trim()
    if (!titulo) {
      setErro('Digite o nome da tarefa.')
      return
    }
    onAdicionar(titulo)
    setTexto('')
  }

  return (
    <form onSubmit={enviar} className="grid items-end gap-3 sm:grid-cols-[1fr_auto]">
      <Input label="Nova tarefa" placeholder="O que você precisa fazer?" value={texto}
        variant={erro ? 'error' : 'default'} aria-describedby={erro ? 'erro-tarefa' : undefined}
        onChange={evento => {
          setTexto(evento.target.value)
          setErro('')
        }}
      />
      <Button type="submit">Adicionar tarefa</Button>
      {erro && <div className="sm:col-span-2"><Alert id="erro-tarefa" variant="error">{erro}</Alert></div>}
    </form>
  )
}
