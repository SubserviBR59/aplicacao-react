# Caderno React

Pequena aplicação para estudar JSX, props e listas. Três cartões apresentam os conceitos. Na área de prática, digite um tópico e pressione Enter ou clique em **Adicionar** para ver a lista crescer. Os tópicos ficam em memória enquanto a página está aberta.

## Como executar

Use Node.js 22.12 ou superior e npm. Na pasta que contém `package.json`, execute:

```sh
npm ci
npm run dev
```

Abra o endereço local indicado pelo Vite. Para verificar o código, execute `npm run lint`. Para gerar a versão de produção, execute `npm run build`. Para visualizá-la localmente, use `npm run preview`.

## Como o projeto está organizado

O projeto foi criado com o template React do Vite. O exemplo de contador e os logotipos iniciais foram removidos. O arquivo `src/main.jsx` monta a aplicação.

| Componente | Arquivo em `src/` | Função |
| --- | --- | --- |
| App | `App/App.jsx` | Usa um Fragment para agrupar cabeçalho, conteúdo e rodapé. Guarda os tópicos em estado e valida cada inclusão. |
| Header | `components/Header/Header.jsx` | Exibe no cabeçalho o título recebido pela prop `titulo`. |
| Card | `components/Card/Card.jsx` | Recebe `titulo`, `descricao` e `exemplo`. O App reutiliza o componente para três conceitos. |
| Lista | `components/Lista/Lista.jsx` | Recebe o array de strings `itens` e usa `.map()` para renderizar um `<li>` por tópico dentro de uma `<ul>`. |
| Footer | `components/Footer/Footer.jsx` | Exibe o texto de rodapé. |

Para verificar a validação, tente adicionar apenas espaços ou repetir “Revisar JSX” com letras minúsculas. Em ambos os casos, a tela exibe uma mensagem e preserva a lista. Como cada tópico tem um texto único e não é renomeado, o próprio texto serve como `key` estável.

## Reflexão

**Qual é a diferença entre a abordagem imperativa (JavaScript puro/manipulação do DOM) e a declarativa (React). Por que o Virtual DOM otimiza a performance?**

O Virtual DOM é uma representação da interface em memória. Durante a reconciliação, o React compara o resultado da nova renderização com o anterior. As chaves estáveis ajudam a reconhecer os tópicos entre renderizações. Ao acrescentar um tópico ao final da lista, o React pode reaproveitar os elementos existentes e inserir apenas o novo item na lista real. Isso evita reconstruções desnecessárias do DOM, embora a comparação também tenha custo e uma alteração manual específica possa ser igualmente eficiente.

## Biblioteca de componentes com Tailwind CSS

Repositório da atividade: [SubserviBR59/aplicacao-react](https://github.com/SubserviBR59/aplicacao-react).

A aplicação usa Tailwind CSS 3 via PostCSS e Autoprefixer. Em `tailwind.config.js`, a opção `content` inclui `./index.html` e `./src/**/*.{js,jsx,ts,tsx}`. O arquivo `src/main.jsx` importa `src/index.css`, que contém as diretivas `@tailwind base`, `@tailwind components` e `@tailwind utilities`. As variantes usam mapas de classes completas para que o Tailwind as encontre durante o build.

| Componente em `src/components` | Props principais | Exemplo na aplicação |
| --- | --- | --- |
| Card | `titulo`, `descricao`, `exemplo`, `categoria`, `variant` | Reaproveita o Card da primeira atividade. As variantes `green`, `orange` e `violet` mudam a borda e a cor do Badge. |
| Button | `variant`, `type`, `onClick`, `disabled`, `children` | `primary` adiciona um tópico. `danger` remove o último e fica desabilitado quando a lista está vazia. |
| Badge | `variant`, `children` | Identifica as categorias dos cartões em verde, laranja ou violeta. |
| Input | `label`, `value`, `onChange`, `variant` | Associa o rótulo ao campo e muda a borda e o foco entre `default`, `error` e `warning`. |
| Alert | `variant`, `children` | Aplica fundo, texto e borda próprios de `success`, `error` e `warning`, com um rótulo textual para cada estado. |

### Como experimentar os alertas

1. Clique em **Adicionar** com o campo vazio. O alerta vermelho explica o erro.
2. Digite **Revisar JSX**, já presente na lista inicial. O alerta amarelo avisa sobre a duplicata.
3. Digite **Estudar Tailwind** e pressione Enter. O tópico aparece na lista e o alerta verde confirma a inclusão.

### Reflexão sobre Tailwind e CSS tradicional

**Quais as vantagens e desvantagens de usar Tailwind CSS em vez de arquivos CSS tradicionais na componentização do React?**

No Button, quem usa o componente escreve `<Button variant="danger">Remover</Button>`. As cores, o espaçamento e os estados de foco e hover ficam definidos em um único lugar. As classes utilitárias tornam rápido testar combinações e ajudam a manter a mesma escala visual em componentes diferentes. Também é possível adaptar o layout à largura da tela no próprio JSX, como na grade dos Cards.

A contrapartida aparece na leitura do componente. Sequências longas de classes ocupam espaço no JSX, exigem familiaridade com o vocabulário do Tailwind e podem se repetir se as variações não forem centralizadas. A aplicação também depende de uma etapa de compilação que detecta as classes utilizadas. Em CSS tradicional, uma classe semântica curta deixa o JSX mais enxuto e pode facilitar uma animação complexa ou uma mudança global de tema. Em troca, é preciso acompanhar os seletores, a cascata e quais componentes cada regra afeta.
