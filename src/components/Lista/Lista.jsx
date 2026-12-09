export default function Lista({ tarefas, onAlternar }) {
  return (
    <ul aria-label="Lista de tarefas" className="divide-y divide-stone-200">
      {tarefas.map(tarefa => (
        <li key={tarefa.id}>
          <label className="flex cursor-pointer items-center gap-4 py-5">
            <input type="checkbox" checked={tarefa.concluida}
              onChange={() => onAlternar(tarefa.id)}
              className="h-5 w-5 shrink-0 accent-emerald-900" />
            <span className={tarefa.concluida ? 'break-words text-stone-500 line-through' : 'break-words text-stone-900'}>
              {tarefa.titulo}
            </span>
          </label>
        </li>
      ))}
    </ul>
  )
}
