export function formatarMoeda(valor) {
  return Number(valor).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function filtrarLivros(livros, termo) {
  if (!termo || !termo.trim()) {
    return livros;
  }
  const termoNormalizado = termo.trim().toLowerCase();
  return livros.filter(
    (livro) =>
      livro.titulo.toLowerCase().includes(termoNormalizado) ||
      livro.autor.toLowerCase().includes(termoNormalizado)
  );
}

export function calcularTotalCarrinho(itens) {
  return itens.reduce(
    (acumulador, item) => acumulador + item.preco * item.quantidade,
    0
  );
}
