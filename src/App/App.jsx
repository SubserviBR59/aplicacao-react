import { useState } from 'react'
import Header from '../components/Header/Header'
import Footer from '../components/Footer/Footer'
import Card from '../components/Card/Card'
import Lista from '../components/Lista/Lista'

const conceitos = [
  {
    titulo: 'JSX',
    descricao: 'Use chaves para mostrar o valor de uma variável dentro de uma tag.',
    exemplo: 'const tema = "React"\nconst titulo = <h1>{tema}</h1>',
  },
  {
    titulo: 'Props',
    descricao: 'Passe dados do componente pai para reutilizar o mesmo cartão com outro título.',
    exemplo: '<Card\n  titulo="Props"\n/>',
  },
  {
    titulo: 'Listas',
    descricao: 'Transforme cada tópico do array em um item da lista com uma chave estável.',
    exemplo: 'itens.map(item => (\n  <li key={item}>{item}</li>\n))',
  },
]

export default function App() {
  const [itens, setItens] = useState(['Revisar JSX', 'Praticar props'])
  const [topico, setTopico] = useState('')
  const [mensagem, setMensagem] = useState('')

  function adicionarTopico(evento) {
    evento.preventDefault()
    const novo = topico.trim()
    if (!novo) {
      setMensagem('Digite um tópico antes de adicionar.')
      return
    }
    if (itens.some(item => item.toLocaleLowerCase('pt-BR') === novo.toLocaleLowerCase('pt-BR'))) {
      setMensagem('Esse tópico já está na lista.')
      return
    }
    setItens([...itens, novo])
    setTopico('')
    setMensagem('Tópico adicionado.')
  }

  return (
    <>
      <Header titulo="Caderno React" />
      <main>
        <section aria-labelledby="conceitos">
          <h2 id="conceitos">Conceitos essenciais</h2>
          <div className="cards">
            {conceitos.map(({ titulo, descricao, exemplo }) => (
              <Card key={titulo} titulo={titulo} descricao={descricao} exemplo={exemplo} />
            ))}
          </div>
        </section>
        <section id="pratica" className="pratica" aria-labelledby="minha-lista">
          <div>
            <h2 id="minha-lista">Minha lista de estudos</h2>
            <Lista itens={itens} />
          </div>
          <form onSubmit={adicionarTopico}>
            <label htmlFor="topico">Novo tópico</label>
            <div className="entrada">
              <input
                id="topico"
                value={topico}
                placeholder="Ex.: Criar meu primeiro Card"
                onChange={evento => {
                  setTopico(evento.target.value)
                  setMensagem('')
                }}
              />
              <button type="submit">Adicionar</button>
            </div>
            <p className="mensagem" role="status">{mensagem}</p>
          </form>
        </section>
      </main>
      <Footer />
    </>
  )
}
