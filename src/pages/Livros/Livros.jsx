import { useState, useEffect, useMemo } from 'react';
import { buscarLivros } from '../../services/api';
import { filtrarLivros } from '../../utils/formatadores';
import { useCarrinho } from '../../hooks/useCarrinho';
import { CampoBusca } from '../../components/CampoBusca/CampoBusca';
import { LivroCard } from '../../components/LivroCard/LivroCard';
import styles from './Livros.module.css';

export function Livros() {
  const [livros, setLivros] = useState([]);
  const [termoBusca, setTermoBusca] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const { adicionarItem } = useCarrinho();

  useEffect(() => {
    let ativo = true;

    async function carregarCatalogo() {
      try {
        setCarregando(true);
        setErro('');
        const dados = await buscarLivros();
        if (ativo) setLivros(dados);
      } catch (err) {
        if (ativo) setErro(err.message || 'Erro ao carregar livros.');
      } finally {
        if (ativo) setCarregando(false);
      }
    }

    carregarCatalogo();
    return () => {
      ativo = false;
    };
  }, []);

  const livrosFiltrados = useMemo(
    () => filtrarLivros(livros, termoBusca),
    [livros, termoBusca]
  );

  if (carregando) {
    return <p className={styles.mensagem}>Carregando catálogo de livros...</p>;
  }

  if (erro) {
    return (
      <div className={styles.erroBox} role="alert">
        <p>{erro}</p>
        <p>Verifique se a API está rodando com o comando npm run api.</p>
      </div>
    );
  }

  return (
    <section>
      <h1 className={styles.tituloPagina}>Catálogo de Livros</h1>

      <CampoBusca
        valor={termoBusca}
        aoAlterar={setTermoBusca}
        aoLimpar={() => setTermoBusca('')}
      />

      {livros.length === 0 ? (
        <p className={styles.mensagem}>Nenhum livro cadastrado no momento.</p>
      ) : livrosFiltrados.length === 0 ? (
        <div className={styles.vazioBox}>
          <p>Nenhum livro encontrado</p>
          <button
            type="button"
            onClick={() => setTermoBusca('')}
            className={styles.botaoLimpar}
          >
            Limpar busca
          </button>
        </div>
      ) : (
        <div className={styles.grade}>
          {livrosFiltrados.map((livro) => (
            <LivroCard
              key={livro.id}
              livro={livro}
              aoAdicionar={adicionarItem}
            />
          ))}
        </div>
      )}
    </section>
  );
}
