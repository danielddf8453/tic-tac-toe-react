import './Square.css';

// Square: representa uma casa do tabuleiro.
// Recebe por props o valor a exibir e a função de clique.
export default function Square({ value, onSquareClick, destaque = false, rotulo }) {
  const classes = [
    'square',
    value === 'X' ? 'square--x' : '',
    value === 'O' ? 'square--o' : '',
    destaque ? 'square--destaque' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type="button" className={classes} onClick={onSquareClick} aria-label={rotulo}>
      {value}
    </button>
  );
}
