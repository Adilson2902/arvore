#pragma once
#include <memory>
#include <stack>
#include <queue>
#include <utility>
#include <vector>

class Arvore {
    struct No {
        explicit No(int valor) : numero(valor) {}
        int numero;
        std::unique_ptr<No> esquerda;
        std::unique_ptr<No> direita;
    };
    using Elo = std::unique_ptr<No>;
    Elo raiz;

    // O elo devolvido pode ser a própria raiz ou um campo do nó pai.
    Elo& localizar(int numero) {
        Elo* elo = &raiz;
        while (*elo && (*elo)->numero != numero) {
            elo = numero < (*elo)->numero ? &(*elo)->esquerda : &(*elo)->direita;
        }
        return *elo;
    }

public:
    enum class Ordem { Em, Pre, Pos };

    bool inserir(int numero) {
        Elo& elo = localizar(numero);
        if (elo) return false;
        elo = std::make_unique<No>(numero);
        return true;
    }

    bool contem(int numero) const {
        const No* atual = raiz.get();
        while (atual && atual->numero != numero)
            atual = (numero < atual->numero ? atual->esquerda : atual->direita).get();
        return atual != nullptr;
    }

    // Uma rodada por nível. Apenas o tamanho inicial da fila pertence ao nível atual.
    std::vector<std::vector<int>> niveis() const {
        std::vector<std::vector<int>> resultado;
        std::queue<const No*> fila;
        if (raiz) fila.push(raiz.get());
        while (!fila.empty()) {
            resultado.emplace_back();
            for (auto n = fila.size(); n > 0; --n) {
                const auto* no = fila.front();
                fila.pop();
                resultado.back().push_back(no->numero);
                if (no->esquerda) fila.push(no->esquerda.get());
                if (no->direita) fila.push(no->direita.get());
            }
        }
        return resultado;
    }

    bool remover(int numero) {
        Elo* elo = &localizar(numero);
        if (!*elo) return false;
        if ((*elo)->esquerda && (*elo)->direita) {
            // O sucessor em ordem é o menor elemento à direita e não tem filho esquerdo.
            Elo* sucessor = &(*elo)->direita;
            while ((*sucessor)->esquerda) sucessor = &(*sucessor)->esquerda;
            (*elo)->numero = (*sucessor)->numero;
            elo = sucessor;
        }
        Elo antigo = std::move(*elo);
        *elo = antigo->esquerda ? std::move(antigo->esquerda) : std::move(antigo->direita);
        return true;
    }

    std::vector<int> percorrer(Ordem ordem) const {
        std::vector<int> resultado;
        std::stack<std::pair<const No*, bool>> pilha;
        if (raiz) pilha.emplace(raiz.get(), false);
        while (!pilha.empty()) {
            const auto etapa = pilha.top();
            pilha.pop();
            const No* no = etapa.first;
            if (etapa.second) {
                resultado.push_back(no->numero);
                continue;
            }
            // A pilha executa as tarefas na ordem inversa à inserção.
            if (ordem == Ordem::Pos) pilha.emplace(no, true);
            if (no->direita) pilha.emplace(no->direita.get(), false);
            if (ordem == Ordem::Em) pilha.emplace(no, true);
            if (no->esquerda) pilha.emplace(no->esquerda.get(), false);
            if (ordem == Ordem::Pre) pilha.emplace(no, true);
        }
        return resultado;
    }

    // Rotações mantêm a liberação iterativa mesmo numa árvore degenerada.
    void limpar() noexcept {
        while (raiz) {
            Elo antigo = std::move(raiz);
            if (antigo->esquerda) {
                raiz = std::move(antigo->esquerda);
                antigo->esquerda = std::move(raiz->direita);
                raiz->direita = std::move(antigo);
            } else {
                raiz = std::move(antigo->direita);
            }
        }
    }
    ~Arvore() { limpar(); }
};
