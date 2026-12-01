import { Link } from 'react-router-dom';
import { useCarrinho } from '../../hooks/useCarrinho';
import { formatarMoeda } from '../../utils/formatadores';
import { ItemCarrinho } from '../../components/ItemCarrinho/ItemCarrinho';
import styles from './Carrinho.module.css';

export function Carrinho() {
  const { itens, alterarQuantidade, removerItem, valorTotal } = useCarrinho();

  if (itens.length === 0) {
    return (
      <section className={styles.vazioBox}>
        <h1>Seu carrinho está vazio</h1>
        <p>Explore nosso catálogo e escolha suas próximas leituras.</p>
        <Link to="/livros" className={styles.botaoCatalogo}>
          Ir para o catálogo
        </Link>
      </section>
    );
  }

  return (
    <section className={styles.wrapper}>
      <h1 className={styles.titulo}>Seu Carrinho</h1>

      <div className={styles.lista}>
        {itens.map((item) => (
          <ItemCarrinho
            key={item.id}
            item={item}
            aoAlterarQuantidade={alterarQuantidade}
            aoRemover={removerItem}
          />
        ))}
      </div>

      <div className={styles.resumoBox}>
        <p className={styles.total}>
          Total da compra: <span>{formatarMoeda(valorTotal)}</span>
        </p>

        <div className={styles.acoes}>
          <Link to="/livros" className={styles.continuar}>
            Continuar comprando
          </Link>
          <Link to="/pagamento" className={styles.finalizar}>
            Finalizar compra
          </Link>
        </div>
      </div>
    </section>
  );
}
