# Árvore binária de busca

**C++ · Estruturas de dados**

Exercício de inserção e consulta de inteiros com nós ligados por ponteiros. Uma pilha auxiliar permite estudar percursos iterativos da árvore.

## Percurso em largura

A opção 9 exibe cada nível da esquerda para a direita e calcula a altura em arestas. Uma raiz sem filhos tem altura zero. A árvore vazia recebe uma mensagem própria. A fila de trabalho guarda no máximo dois níveis consecutivos, sem recursão.

Para testar, use `g++ -std=c++14 teste.cpp -o teste && ./teste`.

## Por onde começar

- [main.cpp](./main.cpp)

## Execução local

```bash
g++ -std=c++14 -Wall main.cpp -o arvore
./arvore
```

## Como conferir

Pela opção 1, insira 8, 3 e 10. Compare a consulta em ordem (3, 8, 10) com a pré-ordem (8, 3, 10). Use 8 para sair. Compare os níveis antes e depois de remover a raiz com a opção 6.

## Explorador de árvores

Compare a forma da árvore de inserção com uma construção balanceada e acompanhe o caminho da busca.

Baixe o repositório e abra [o painel local](percursos/index.html) no navegador. O exemplo já vem preenchido. Separe inteiros por espaço ou vírgula. Duplicatas contam uma única vez. A remoção e a busca são opcionais. Use **Fixar referência**, altere os parâmetros e clique em **Analisar** para comparar os indicadores.

Altura em arestas, com raiz no nível zero. A remoção substitui por sucessor quando há dois filhos. Até 400 inteiros. A análise roda localmente e não altera a aplicação. Use dados fictícios. O CSV respeita a busca e a ordenação. O JSON inclui toda a entrada e os parâmetros.

Para testar o cálculo com Node.js 18 ou superior, execute `node --test percursos/percursos.test.cjs`.
