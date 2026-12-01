import { createContext, useState, useMemo, useCallback } from 'react';
import PropTypes from 'prop-types';
import { calcularTotalCarrinho } from '../utils/formatadores';

export const CarrinhoContext = createContext(null);

export function CarrinhoProvider({ children }) {
  const [itens, setItens] = useState([]);

  const adicionarItem = useCallback((livro) => {
    if (!livro || livro.estoque <= 0) return;

    setItens((itensAtuais) => {
      const existente = itensAtuais.find((item) => item.id === livro.id);
      if (existente) {
        if (existente.quantidade >= livro.estoque) {
          return itensAtuais;
        }
        return itensAtuais.map((item) =>
          item.id === livro.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        );
      }
      return [...itensAtuais, { ...livro, quantidade: 1 }];
    });
  }, []);

  const alterarQuantidade = useCallback((id, novaQuantidade) => {
    setItens((itensAtuais) =>
      itensAtuais.map((item) => {
        if (item.id !== id) return item;
        const qtdValidada = Math.max(1, Math.min(novaQuantidade, item.estoque));
        return { ...item, quantidade: qtdValidada };
      })
    );
  }, []);

  const removerItem = useCallback((id) => {
    setItens((itensAtuais) => itensAtuais.filter((item) => item.id !== id));
  }, []);

  const limparCarrinho = useCallback(() => {
    setItens([]);
  }, []);

  const quantidadeTotal = useMemo(
    () => itens.reduce((soma, item) => soma + item.quantidade, 0),
    [itens]
  );

  const valorTotal = useMemo(() => calcularTotalCarrinho(itens), [itens]);

  const value = useMemo(
    () => ({
      itens,
      adicionarItem,
      alterarQuantidade,
      removerItem,
      limparCarrinho,
      quantidadeTotal,
      valorTotal,
    }),
    [
      itens,
      adicionarItem,
      alterarQuantidade,
      removerItem,
      limparCarrinho,
      quantidadeTotal,
      valorTotal,
    ]
  );

  return (
    <CarrinhoContext.Provider value={value}>
      {children}
    </CarrinhoContext.Provider>
  );
}

CarrinhoProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
