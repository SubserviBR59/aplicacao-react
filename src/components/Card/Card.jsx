export default function Card({ titulo, descricao, exemplo }) {
  return (
    <article className="card">
      <h3>{titulo}</h3>
      <p>{descricao}</p>
      <pre><code>{exemplo}</code></pre>
    </article>
  )
}
