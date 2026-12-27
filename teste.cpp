// g++ -std=c++14 -Wall -Wextra -pedantic teste.cpp -o teste && ./teste
#include "Arvore.h"
#include <cassert>
#include <random>
#include <set>

int main() {
    using Ordem = Arvore::Ordem;
    Arvore arvore;
    assert(!arvore.contem(8) && !arvore.remover(8));
    for (int n : {8, 3, 10, 1, 5, 9, 11}) assert(arvore.inserir(n));
    assert(!arvore.inserir(8));
    assert(arvore.percorrer(Ordem::Em) == std::vector<int>({1,3,5,8,9,10,11}));
    assert(arvore.percorrer(Ordem::Pre) == std::vector<int>({8,3,1,5,10,9,11}));
    assert(arvore.percorrer(Ordem::Pos) == std::vector<int>({1,5,3,9,11,10,8}));
    assert(arvore.remover(8));
    assert(arvore.remover(3));
    assert(arvore.percorrer(Ordem::Em) == std::vector<int>({1,5,9,10,11}));
    arvore.limpar();
    arvore.limpar();
    std::set<int> controle;
    std::mt19937 gerador(123);
    for (int i = 0; i < 1500; ++i) {
        const int n = static_cast<int>(gerador() % 200);
        if (gerador() % 2) assert(arvore.inserir(n) == controle.insert(n).second);
        else assert(arvore.remover(n) == (controle.erase(n) != 0));
        assert(arvore.percorrer(Ordem::Em) == std::vector<int>(controle.begin(), controle.end()));
    }
}
