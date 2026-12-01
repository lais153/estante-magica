import PropTypes from 'prop-types';
import styles from './CampoBusca.module.css';

export function CampoBusca({ valor, aoAlterar, aoLimpar }) {
  return (
    <div className={styles.buscaContainer}>
      <label htmlFor="campo-busca-livros" className={styles.label}>
        Buscar por título ou autor
      </label>
      <div className={styles.inputGrupo}>
        <input
          id="campo-busca-livros"
          type="text"
          value={valor}
          onChange={(e) => aoAlterar(e.target.value)}
          placeholder="Digite o nome do livro ou autor..."
          className={styles.input}
        />
        {valor && (
          <button
            type="button"
            onClick={aoLimpar}
            className={styles.botaoLimpar}
          >
            Limpar
          </button>
        )}
      </div>
    </div>
  );
}

CampoBusca.propTypes = {
  valor: PropTypes.string.isRequired,
  aoAlterar: PropTypes.func.isRequired,
  aoLimpar: PropTypes.func.isRequired,
};
