#include "Arvore.h"
#include <iostream>

int main() {
    Arvore arvore;
    int opcao, numero = 0;
    for (;;) {
        std::cout << "1 Inserir | 2 Buscar | 3 Em ordem | 4 Pré-ordem | 5 Pós-ordem\n"
                     "6 Remover | 7 Limpar | 8 Sair | 9 Exibir níveis\n> ";
        if (!(std::cin >> opcao)) {
            if (std::cin.eof()) return 0;
            std::cerr << "Opção inválida.\n";
            return 1;
        }
        if (opcao == 1 || opcao == 2 || opcao == 6) {
            std::cout << "Número: ";
            if (!(std::cin >> numero)) {
                std::cerr << "Informe um inteiro.\n";
                return 1;
            }
        }
        switch (opcao) {
        case 1: std::cout << (arvore.inserir(numero) ? "Inserido" : "Já existe") << '\n'; break;
        case 2: std::cout << (arvore.contem(numero) ? "Encontrado" : "Ausente") << '\n'; break;
        case 3: case 4: case 5: {
            const auto ordem = opcao == 3 ? Arvore::Ordem::Em :
                               opcao == 4 ? Arvore::Ordem::Pre : Arvore::Ordem::Pos;
            const auto numeros = arvore.percorrer(ordem);
            if (numeros.empty()) std::cout << "Árvore vazia";
            for (int valor : numeros) std::cout << valor << ' ';
            std::cout << '\n';
            break;
        }
        case 6: std::cout << (arvore.remover(numero) ? "Removido" : "Ausente") << '\n'; break;
        case 7: arvore.limpar(); std::cout << "Árvore esvaziada\n"; break;
        case 8: return 0;
        case 9: {
            const auto linhas = arvore.niveis();
            if (linhas.empty()) std::cout << "Árvore vazia\n";
            for (std::size_t i = 0; i < linhas.size(); ++i) {
                std::cout << "Nível " << i << ':';
                for (int valor : linhas[i]) std::cout << ' ' << valor;
                std::cout << '\n';
            }
            if (!linhas.empty()) std::cout << "Altura: " << linhas.size() - 1 << '\n';
            break;
        }
        default: std::cerr << "Escolha uma opção entre 1 e 9.\n";
        }
    }
}
