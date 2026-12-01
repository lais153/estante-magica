const BASE_URL = 'http://localhost:3001';

export async function buscarLivros() {
  const resposta = await fetch(`${BASE_URL}/livros`);
  if (!resposta.ok) {
    throw new Error('Não foi possível carregar o catálogo de livros.');
  }
  return resposta.json();
}

export async function buscarLivroPorId(id) {
  const resposta = await fetch(`${BASE_URL}/livros/${id}`);
  if (resposta.status === 404) {
    return null;
  }
  if (!resposta.ok) {
    throw new Error('Erro ao buscar os detalhes do livro.');
  }
  return resposta.json();
}
