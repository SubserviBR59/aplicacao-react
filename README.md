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

**Explique a diferença entre a abordagem imperativa (JavaScript puro/manipulação do DOM) e a declarativa (React). Por que o Virtual DOM otimiza a performance?**

Na abordagem imperativa, descrevemos os passos para alterar a página. Para acrescentar um tópico, poderíamos localizar a lista com `querySelector`, criar um elemento com `createElement('li')`, preencher seu `textContent` e inseri-lo com `append`.

Na abordagem declarativa, descrevemos como a interface deve aparecer para os dados atuais. Neste projeto, o formulário atualiza o array com `setItens` e o componente Lista declara em JSX que cada string corresponde a um item. Quando o estado muda, o React executa a renderização e sincroniza o DOM com o resultado.

O Virtual DOM é uma representação da interface em memória. Durante a reconciliação, o React compara o resultado da nova renderização com o anterior. As chaves estáveis ajudam a reconhecer os tópicos entre renderizações. Ao acrescentar um tópico ao final da lista, o React pode reaproveitar os elementos existentes e inserir apenas o novo item na lista real. Isso evita reconstruções desnecessárias do DOM, embora a comparação também tenha custo e uma alteração manual específica possa ser igualmente eficiente.
