import { useState } from 'react'
import Header from '../components/Header/Header'
import Footer from '../components/Footer/Footer'
import Card from '../components/Card/Card'
import Lista from '../components/Lista/Lista'

import Button from '../components/Button/Button'
import Input from '../components/Input/Input'
import Alert from '../components/Alert/Alert'

const conceitos = [
  {
    titulo: 'JSX',
    categoria: 'Sintaxe',
    variant: 'green',
    descricao: 'Use chaves para mostrar o valor de uma variável dentro de uma tag.',
    exemplo: 'const tema = "React"\nconst titulo = <h1>{tema}</h1>',
  },
  {
    titulo: 'Props',
    categoria: 'Componentes',
    variant: 'orange',
    descricao: 'Passe dados do componente pai para reutilizar o mesmo cartão com outro título.',
    exemplo: '<Card\n  titulo="Props"\n/>',
  },
  {
    titulo: 'Listas',
    categoria: 'Coleções',
    variant: 'violet',
    descricao: 'Transforme cada tópico do array em um item da lista com uma chave estável.',
    exemplo: 'itens.map(item => (\n  <li key={item}>{item}</li>\n))',
  },
]

export default function App() {
  const [itens, setItens] = useState(['Revisar JSX', 'Praticar props'])
  const [topico, setTopico] = useState('')
  const [aviso, setAviso] = useState(null)
  const campoInvalido = aviso?.variant === 'error' || aviso?.variant === 'warning'

  function adicionarTopico(evento) {
    evento.preventDefault()
    const novo = topico.trim()
    if (!novo) {
      setAviso({ variant: 'error', texto: 'Digite um tópico antes de adicionar.' })
      return
    }
    if (itens.some(item => item.toLocaleLowerCase('pt-BR') === novo.toLocaleLowerCase('pt-BR'))) {
      setAviso({ variant: 'warning', texto: 'Esse tópico já está na lista.' })
      return
    }
    setItens([...itens, novo])
    setTopico('')
    setAviso({ variant: 'success', texto: 'Tópico adicionado.' })
  }

  function removerUltimo() {
    setItens(itens.slice(0, -1))
    setAviso({ variant: 'success', texto: 'Último tópico removido.' })
  }

  return (
    <>
      <Header titulo="Caderno React" />
      <main>
        <section aria-labelledby="conceitos">
          <h2 id="conceitos" className="mb-5 font-display text-3xl tracking-tight">Conceitos essenciais</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {conceitos.map(conceito => <Card key={conceito.titulo} {...conceito} />)}
          </div>
        </section>
        <section id="pratica" aria-labelledby="minha-lista"
          className="my-10 grid gap-6 border-t border-stone-300 pt-8 md:grid-cols-2">
          <div>
            <h2 id="minha-lista" className="mb-4 font-display text-3xl tracking-tight">Minha lista de estudos</h2>
            {itens.length > 0 ? <Lista itens={itens} /> : <p>A lista está vazia.</p>}
          </div>
          <form className="grid content-start gap-3" onSubmit={adicionarTopico}>
            <Input
              label="Novo tópico"
              value={topico}
              placeholder="Ex.: Criar meu primeiro Card"
              variant={campoInvalido ? aviso.variant : 'default'}
              aria-describedby={campoInvalido ? 'aviso-topico' : undefined}
              onChange={evento => {
                setTopico(evento.target.value)
                setAviso(null)
              }}
            />
            <div className="flex flex-wrap gap-2">
              <Button variant="primary" type="submit">Adicionar</Button>
              <Button variant="danger" onClick={removerUltimo} disabled={!itens.length}>Remover último</Button>
            </div>
            {aviso && <Alert id="aviso-topico" variant={aviso.variant}>{aviso.texto}</Alert>}
          </form>
        </section>
      </main>
      <Footer />
    </>
  )
}
