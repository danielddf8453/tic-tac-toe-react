# Jogo da Velha (tic-tac-toe-react)

Aplicação React para dois jogadores, desenvolvida como atividade avaliativa da disciplina **Frontend Frameworks**. O jogador **X** começa, os jogadores se alternam a cada jogada válida, e o jogo identifica vitória (3 linhas, 3 colunas e 2 diagonais), empate e permite iniciar um novo jogo a qualquer momento.

## Tecnologias utilizadas

- React 18
- JavaScript (ES6+) e JSX
- CSS
- Vite (ambiente de desenvolvimento)

## Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior
- npm (já incluído com o Node.js)
- Git

## Como executar

```bash
# 1. Clonar o repositório
git clone https://github.com/SEU-USUARIO/tic-tac-toe-react.git
cd tic-tac-toe-react

# 2. Instalar as dependências
npm install

# 3. Iniciar a aplicação
npm run dev
```

Abra o endereço exibido no terminal (normalmente http://localhost:5173).

## Estrutura do projeto

```
src/
├── components/
│   ├── Board/    # estado da partida e regras do jogo
│   └── Square/   # uma casa do tabuleiro (value + onSquareClick por props)
├── App.jsx
├── App.css
└── main.jsx
```

## Daniel Dantas de Farias, Sistemas da Informação, 4o Período NOITE


