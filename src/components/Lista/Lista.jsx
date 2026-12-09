import { useState } from 'react'

const iniciais = [
  { id: 'ler', titulo: 'Ler o enunciado da atividade', concluida: false },
  { id: 'testar', titulo: 'Testar o formulário no navegador', concluida: false },
]

export default function Lista() {
  const [tarefas, setTarefas] = useState(iniciais)

  function alternar(id) {
    setTarefas(atuais => atuais.map(tarefa =>
      tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
    ))
  }

  return (
    <ul className="divide-y divide-stone-200">
      {tarefas.map(tarefa => (
        <li key={tarefa.id}>
          <label className="flex cursor-pointer items-center gap-3 py-4">
            <input type="checkbox" checked={tarefa.concluida} onChange={() => alternar(tarefa.id)} />
            <span>{tarefa.titulo}</span>
          </label>
        </li>
      ))}
    </ul>
  )
}
