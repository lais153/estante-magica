import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { esquemaPagamento, todosDigitosIguais } from '../../utils/validacoes';
import { formatarMoeda } from '../../utils/formatadores';
import { useCarrinho } from '../../hooks/useCarrinho';
import styles from './Pagamento.module.css';

export function Pagamento() {
  const [processando, setProcessando] = useState(false);
  const { valorTotal, limparCarrinho } = useCarrinho();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(esquemaPagamento),
  });

  function aoEnviar(dados) {
    setProcessando(true);

    setTimeout(() => {
      setProcessando(false);
      if (todosDigitosIguais(dados.numeroCartao)) {
        navigate('/falha', {
          state: { mensagem: 'tentativa de golpe' },
        });
      } else {
        limparCarrinho();
        navigate('/sucesso');
      }
    }, 1500);
  }

  return (
    <section className={styles.wrapper}>
      <h1 className={styles.titulo}>Pagamento</h1>
      <p className={styles.total}>
        Total a pagar: <strong>{formatarMoeda(valorTotal)}</strong>
      </p>

      <form onSubmit={handleSubmit(aoEnviar)} className={styles.form} noValidate>
        <div className={styles.campo}>
          <label htmlFor="titular">Nome do titular do cartão</label>
          <input
            id="titular"
            type="text"
            placeholder="Como está impresso no cartão"
            {...register('titular')}
          />
          {errors.titular && (
            <span className={styles.erro}>{errors.titular.message}</span>
          )}
        </div>

        <div className={styles.campo}>
          <label htmlFor="numeroCartao">Número do cartão (16 dígitos)</label>
          <input
            id="numeroCartao"
            type="text"
            placeholder="0000 0000 0000 0000"
            {...register('numeroCartao')}
          />
          {errors.numeroCartao && (
            <span className={styles.erro}>{errors.numeroCartao.message}</span>
          )}
        </div>

        <div className={styles.linhaDupla}>
          <div className={styles.campo}>
            <label htmlFor="validade">Validade (MM/AA)</label>
            <input
              id="validade"
              type="text"
              placeholder="08/29"
              {...register('validade')}
            />
            {errors.validade && (
              <span className={styles.erro}>{errors.validade.message}</span>
            )}
          </div>

          <div className={styles.campo}>
            <label htmlFor="cvv">CVV (3 dígitos)</label>
            <input
              id="cvv"
              type="text"
              placeholder="123"
              maxLength={3}
              {...register('cvv')}
            />
            {errors.cvv && (
              <span className={styles.erro}>{errors.cvv.message}</span>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={processando}
          className={styles.botaoPagar}
        >
          {processando ? 'Processando compra...' : 'Confirmar pagamento'}
        </button>
      </form>
    </section>
  );
}
