export default function Lista({ itens }) {
  return (
    <ul className="list-disc space-y-1 pl-5 marker:text-emerald-700">
      {itens.map((item) => <li className="break-words pl-1" key={item}>{item}</li>)}
    </ul>
  )
}
