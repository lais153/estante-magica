import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { buscarLivroPorId } from '../../services/api';
import { formatarMoeda } from '../../utils/formatadores';
import { useCarrinho } from '../../hooks/useCarrinho';
import styles from './DetalheLivro.module.css';

export function DetalheLivro() {
  const { id } = useParams();
  const [livro, setLivro] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [naoEncontrado, setNaoEncontrado] = useState(false);
  const [erro, setErro] = useState('');
  const { adicionarItem } = useCarrinho();

  useEffect(() => {
    let ativo = true;

    async function carregarDetalhe() {
      try {
        setCarregando(true);
        setErro('');
        setNaoEncontrado(false);
        const dados = await buscarLivroPorId(id);
        if (!ativo) return;
        if (!dados) {
          setNaoEncontrado(true);
        } else {
          setLivro(dados);
        }
      } catch (err) {
        if (ativo) setErro(err.message || 'Erro ao carregar livro.');
      } finally {
        if (ativo) setCarregando(false);
      }
    }

    carregarDetalhe();
    return () => {
      ativo = false;
    };
  }, [id]);

  if (carregando) {
    return <p className={styles.mensagem}>Carregando detalhes do livro...</p>;
  }

  if (erro) {
    return (
      <div className={styles.avisoBox} role="alert">
        <p>{erro}</p>
        <Link to="/livros" className={styles.linkVoltar}>
          Voltar ao catálogo
        </Link>
      </div>
    );
  }

  if (naoEncontrado || !livro) {
    return (
      <div className={styles.avisoBox}>
        <h1>Livro não encontrado</h1>
        <Link to="/livros" className={styles.linkVoltar}>
          Voltar ao catálogo
        </Link>
      </div>
    );
  }

  const esgotado = livro.estoque === 0;

  return (
    <section className={styles.wrapper}>
      <Link to="/livros" className={styles.voltar}>
        ← Voltar para livros
      </Link>

      <article className={styles.detalheCard}>
        <img
          src={livro.capa}
          alt={`Capa do livro ${livro.titulo} por ${livro.autor}`}
          className={styles.capa}
        />

        <div className={styles.info}>
          <span className={styles.categoria}>{livro.categoria}</span>
          <h1 className={styles.titulo}>{livro.titulo}</h1>
          <p className={styles.autor}>Autor: {livro.autor}</p>
          <p className={styles.preco}>{formatarMoeda(livro.preco)}</p>
          <p className={styles.resumo}>{livro.resumo}</p>

          <div className={styles.estoqueRow}>
            <span>Estoque disponível: {livro.estoque} unidade(s)</span>
            {esgotado && <span className={styles.seloEsgotado}>Esgotado</span>}
          </div>

          <button
            type="button"
            disabled={esgotado}
            onClick={() => adicionarItem(livro)}
            className={styles.botaoAdicionar}
          >
            {esgotado ? 'Esgotado' : 'Adicionar ao carrinho'}
          </button>
        </div>
      </article>
    </section>
  );
}
