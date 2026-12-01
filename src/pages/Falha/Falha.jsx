import { Link } from 'react-router-dom';
import styles from './Falha.module.css';

export function Falha() {
  return (
    <section className={styles.box} role="alert">
      <h1 className={styles.titulo}>Falha no pagamento</h1>
      <p className={styles.mensagemExata}>tentativa de golpe</p>
      <p className={styles.descricao}>
        O cartão informado foi recusado pela operadora. Seus itens continuam salvos no carrinho.
      </p>
      <Link to="/pagamento" className={styles.botao}>
        Tentar novamente
      </Link>
    </section>
  );
}
