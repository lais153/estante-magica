import { Link } from 'react-router-dom';
import styles from './Sucesso.module.css';

export function Sucesso() {
  return (
    <section className={styles.box}>
      <h1 className={styles.titulo}>Compra aprovada com sucesso!</h1>
      <p className={styles.texto}>
        Obrigado por comprar na Estante Mágica. Seu pedido já foi confirmado.
      </p>
      <Link to="/livros" className={styles.botao}>
        Voltar ao catálogo
      </Link>
    </section>
  );
}
