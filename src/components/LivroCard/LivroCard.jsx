import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import { formatarMoeda } from '../../utils/formatadores';
import styles from './LivroCard.module.css';

export function LivroCard({ livro, aoAdicionar }) {
  const esgotado = livro.estoque === 0;

  return (
    <article className={styles.card}>
      <div className={styles.capaWrapper}>
        <img
          src={livro.capa}
          alt={`Capa do livro ${livro.titulo}, escrito por ${livro.autor}`}
          className={styles.capa}
        />
        {esgotado && <span className={styles.seloEsgotado}>Esgotado</span>}
      </div>

      <div className={styles.conteudo}>
        <span className={styles.categoria}>{livro.categoria}</span>
        <h2 className={styles.titulo}>{livro.titulo}</h2>
        <p className={styles.autor}>{livro.autor}</p>
        <p className={styles.preco}>{formatarMoeda(livro.preco)}</p>

        <div className={styles.acoes}>
          <Link to={`/livros/${livro.id}`} className={styles.botaoDetalhe}>
            Ver detalhe
          </Link>
          <button
            type="button"
            disabled={esgotado}
            onClick={() => aoAdicionar(livro)}
            className={styles.botaoAdicionar}
          >
            {esgotado ? 'Indisponível' : 'Adicionar ao carrinho'}
          </button>
        </div>
      </div>
    </article>
  );
}

LivroCard.propTypes = {
  livro: PropTypes.shape({
    id: PropTypes.string.isRequired,
    titulo: PropTypes.string.isRequired,
    autor: PropTypes.string.isRequired,
    preco: PropTypes.number.isRequired,
    categoria: PropTypes.string.isRequired,
    capa: PropTypes.string.isRequired,
    estoque: PropTypes.number.isRequired,
  }).isRequired,
  aoAdicionar: PropTypes.func.isRequired,
};
