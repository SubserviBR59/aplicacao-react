# Gerenciador de tarefas

Atividade de React sobre compartilhamento de estado e efeitos. O formulário permite acrescentar tarefas. Marque uma caixa para concluir a tarefa e desmarque para reabri-la. O resumo e o título da aba mostram a mesma quantidade de pendências. O cronômetro exibe minutos e segundos desde a abertura da página. Recarregar a aplicação reinicia a sessão.

[Gerenciador de tarefas no GitHub](https://github.com/SubserviBR59/aplicacao-react/tree/gerenciador-de-tarefas)

## Como executar

Use Node.js 22.12 ou superior. Na pasta que contém o arquivo `package.json`, execute:

```sh
npm ci
npm run dev
```

Abra o endereço exibido pelo Vite. Use `npm run lint` para verificar o código e `npm run build` para gerar a versão de produção.

## Exercício guiado

No commit `aa6aaaf`, a própria Lista mantinha o array de tarefas com `useState` e tratava as mudanças de conclusão. Para permitir que o formulário e o resumo também participassem, movemos esse estado e as operações sobre ele para o ancestral comum, App. O campo de texto e sua mensagem de validação continuam locais ao Formulario.

| Componente | O que recebe ou mantém | O que faz |
| --- | --- | --- |
| App | Mantém o array de tarefas | Cria e atualiza tarefas. Calcula as pendências a partir do array e sincroniza o título da aba. |
| Formulario | Recebe a função `onAdicionar` | Valida e remove espaços nas extremidades. Envia o título ao pai ao pressionar Enter ou clicar no botão. |
| Lista | Recebe `tarefas` e `onAlternar` | Exibe cada tarefa pela sua ID estável. Ao marcar a caixa, envia a ID ao pai. |
| Cronometro | Mantém os segundos transcorridos | Inicia um intervalo, mede o tempo decorrido e cancela o intervalo ao desmontar. |

## Como verificar na interface

1. Ao abrir a aplicação, a lista e a aba indicam duas tarefas pendentes.
2. Envie um título em branco. O formulário pede um nome e o contador permanece em dois.
3. Adicione uma tarefa. A lista e a aba passam a indicar três pendências.
4. Marque ou desmarque as caixas. O título acompanha a contagem, inclusive no singular e quando chega a zero.
5. Observe o cronômetro enquanto digita ou conclui tarefas. Ele continua contando a mesma sessão.

## Reflexão

**O que acontece se omitirmos o array de dependências do useEffect?**

Sem o array, o React executa o efeito após cada renderização confirmada do componente. Se houver uma função de limpeza, ela roda antes de o efeito ser executado novamente e também quando o componente é desmontado. Se o efeito atualizar um estado que sempre muda, isso pode disparar novas renderizações em sequência.

No App, `[resumo]` faz o efeito atualizar `document.title` na montagem e quando o texto das pendências muda. No Cronometro, `[]` mantém o mesmo intervalo durante a montagem. O retorno chama `clearInterval`, para que o intervalo pare quando o componente sair da tela. Em desenvolvimento, o Strict Mode faz um ciclo adicional de configuração e limpeza para verificar esse comportamento.

**Como funciona o fluxo de dados no lifting state up?**

O estado que vários componentes precisam consultar ou modificar fica no pai comum. Neste projeto, os dados descem pelas props: App entrega o array à Lista. Os eventos sobem por funções também passadas por props: Formulario chama `onAdicionar(titulo)` e Lista chama `onAlternar(id)`. App atualiza a única lista de tarefas e o React renderiza a nova versão. Assim, marcar uma caixa altera tanto o item quanto o total de pendências, sem manter contadores independentes nos filhos.
