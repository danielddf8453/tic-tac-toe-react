import { useState } from 'react';
import Square from '../Square/Square';
import './Board.css';

// As oito combinações vencedoras: 3 linhas, 3 colunas e 2 diagonais.
const LINHAS_VENCEDORAS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// Retorna { jogador, linha } se houver vencedor; caso contrário, null.
function calcularVencedor(casas) {
  for (const linha of LINHAS_VENCEDORAS) {
    const [a, b, c] = linha;
    if (casas[a] && casas[a] === casas[b] && casas[a] === casas[c]) {
      return { jogador: casas[a], linha };
    }
  }
  return null;
}

// Board: controla o tabuleiro, o estado compartilhado da partida e as regras.
export default function Board() {
  const [casas, setCasas] = useState(Array(9).fill(null));
  const [xEhOProximo, setXEhOProximo] = useState(true);

  const resultado = calcularVencedor(casas);
  const empate = !resultado && casas.every((casa) => casa !== null);
  const jogadorDaVez = xEhOProximo ? 'X' : 'O';

  function handleClick(posicao) {
    // Jogada inválida: casa ocupada ou partida já encerrada.
    // Retorna sem alterar o tabuleiro e sem alternar o jogador.
    if (casas[posicao] || resultado) {
      return;
    }

    // Imutabilidade: cria uma cópia do array em vez de alterar o estado.
    const novasCasas = casas.slice();
    novasCasas[posicao] = jogadorDaVez;

    setCasas(novasCasas);
    setXEhOProximo(!xEhOProximo);
  }

  function handleNovoJogo() {
    setCasas(Array(9).fill(null));
    setXEhOProximo(true);
  }

  let status;
  if (resultado) {
    status = (
      <>
        Vencedor: <span className={`board__simbolo board__simbolo--${resultado.jogador}`}>{resultado.jogador}</span>
      </>
    );
  } else if (empate) {
    status = 'Empate';
  } else {
    status = (
      <>
        Próximo jogador: <span className={`board__simbolo board__simbolo--${jogadorDaVez}`}>{jogadorDaVez}</span>
      </>
    );
  }

  function renderizarCasa(posicao) {
    const linha = Math.floor(posicao / 3) + 1;
    const coluna = (posicao % 3) + 1;
    const conteudo = casas[posicao] ?? 'vazia';

    return (
      <Square
        key={posicao}
        value={casas[posicao]}
        onSquareClick={() => handleClick(posicao)}
        destaque={resultado ? resultado.linha.includes(posicao) : false}
        rotulo={`Linha ${linha}, coluna ${coluna}: ${conteudo}`}
      />
    );
  }

  return (
    <section className="board">
      <p className="board__status" role="status" aria-live="polite">
        {status}
      </p>

      <div className="board__grade">
        {[0, 1, 2].map((linha) => (
          <div className="board__linha" key={linha}>
            {[0, 1, 2].map((coluna) => renderizarCasa(linha * 3 + coluna))}
          </div>
        ))}
      </div>

      <button type="button" className="board__novo-jogo" onClick={handleNovoJogo}>
        Novo Jogo
      </button>
    </section>
  );
}
