import { Link } from 'react-router-dom';
import { useCarrinho } from '../../hooks/useCarrinho';
import styles from './Header.module.css';

export function Header() {
  const { quantidadeTotal } = useCarrinho();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/livros" className={styles.logo}>
          📚 Estante Mágica
        </Link>

        <nav className={styles.nav} aria-label="Navegação principal">
          <Link to="/livros" className={styles.link}>
            Catálogo
          </Link>
          <Link to="/carrinho" className={styles.linkCarrinho}>
            Carrinho
            <span className={styles.badge} aria-label={`${quantidadeTotal} itens no carrinho`}>
              {quantidadeTotal}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
