import PropTypes from 'prop-types';
import { formatarMoeda } from '../../utils/formatadores';
import styles from './ItemCarrinho.module.css';

export function ItemCarrinho({ item, aoAlterarQuantidade, aoRemover }) {
  const subtotal = item.preco * item.quantidade;

  return (
    <article className={styles.item}>
      <img
        src={item.capa}
        alt={`Capa do livro ${item.titulo}`}
        className={styles.capa}
      />

      <div className={styles.info}>
        <h3 className={styles.titulo}>{item.titulo}</h3>
        <p className={styles.autor}>{item.autor}</p>
        <p className={styles.unitario}>Unitário: {formatarMoeda(item.preco)}</p>
      </div>

      <div className={styles.controles}>
        <div className={styles.quantidadeBox}>
          <button
            type="button"
            aria-label={`Diminuir quantidade de ${item.titulo}`}
            disabled={item.quantidade <= 1}
            onClick={() => aoAlterarQuantidade(item.id, item.quantidade - 1)}
            className={styles.botaoQtd}
          >
            -
          </button>
          <span className={styles.qtdValor}>{item.quantidade}</span>
          <button
            type="button"
            aria-label={`Aumentar quantidade de ${item.titulo}`}
            disabled={item.quantidade >= item.estoque}
            onClick={() => aoAlterarQuantidade(item.id, item.quantidade + 1)}
            className={styles.botaoQtd}
          >
            +
          </button>
        </div>

        <p className={styles.subtotal}>{formatarMoeda(subtotal)}</p>

        <button
          type="button"
          onClick={() => aoRemover(item.id)}
          className={styles.botaoRemover}
        >
          Remover
        </button>
      </div>
    </article>
  );
}

ItemCarrinho.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.string.isRequired,
    titulo: PropTypes.string.isRequired,
    autor: PropTypes.string.isRequired,
    preco: PropTypes.number.isRequired,
    capa: PropTypes.string.isRequired,
    estoque: PropTypes.number.isRequired,
    quantidade: PropTypes.number.isRequired,
  }).isRequired,
  aoAlterarQuantidade: PropTypes.func.isRequired,
  aoRemover: PropTypes.func.isRequired,
};
