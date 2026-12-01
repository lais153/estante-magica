import { Link } from 'react-router-dom';
import styles from './NaoEncontrada.module.css';

export function NaoEncontrada() {
  return (
    <section className={styles.box}>
      <h1 className={styles.codigo}>404</h1>
      <h2>Página não encontrada</h2>
      <p>O endereço que você tentou acessar não existe.</p>
      <Link to="/livros" className={styles.botao}>
        Ir para o catálogo de livros
      </Link>
    </section>
  );
}
