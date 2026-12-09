import { useEffect, useState } from 'react'
import Cronometro from '../components/Cronometro/Cronometro'
import Formulario from '../components/Formulario/Formulario'
import Lista from '../components/Lista/Lista'

const iniciais = [
  { id: 'ler', titulo: 'Ler o enunciado da atividade', concluida: false },
  { id: 'testar', titulo: 'Testar o formulário no navegador', concluida: false },
]

export default function App() {
  const [tarefas, setTarefas] = useState(iniciais)
  const pendentes = tarefas.filter(tarefa => !tarefa.concluida).length
  const resumo = pendentes === 1 ? '1 tarefa pendente' : `${pendentes} tarefas pendentes`

  useEffect(() => {
    document.title = resumo
  }, [resumo])

  function adicionar(titulo) {
    const nova = { id: crypto.randomUUID(), titulo, concluida: false }
    setTarefas(atuais => [...atuais, nova])
  }

  function alternar(id) {
    setTarefas(atuais => atuais.map(tarefa =>
      tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
    ))
  }

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-1 pb-12">
      <header className="flex items-center justify-between border-b border-stone-300 py-5">
        <span className="flex items-center gap-2 text-sm font-semibold">
          <b aria-hidden="true" className="rounded bg-emerald-900 px-2 py-1 font-mono text-white">{'{ }'}</b>
          Caderno de código
        </span>
        <Cronometro />
      </header>
      <h1 className="mb-8 mt-10 font-display text-5xl tracking-tighter sm:mt-16 sm:text-7xl">
        Minhas tarefas<span className="text-orange-700" aria-hidden="true">.</span>
      </h1>
      <Formulario onAdicionar={adicionar} />
      <section aria-labelledby="resumo" className="mt-10 rounded-lg border border-stone-200 border-t-4 border-t-emerald-800 bg-white px-5 sm:px-7">
        <h2 id="resumo" aria-live="polite" className="border-b border-stone-200 py-5 font-display text-2xl">
          {resumo}
        </h2>
        <Lista tarefas={tarefas} onAlternar={alternar} />
      </section>
    </main>
  )
}
