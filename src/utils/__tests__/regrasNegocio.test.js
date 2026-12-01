import { describe, it, expect } from 'vitest';
import { filtrarLivros, calcularTotalCarrinho } from '../formatadores';
import { todosDigitosIguais } from '../validacoes';

describe('Regras de Negócio - Livraria Estante Mágica', () => {
  const catalogoMock = [
    { id: '1', titulo: 'Duna', autor: 'Frank Herbert', preco: 80 },
    { id: '2', titulo: 'Código Limpo', autor: 'Robert C. Martin', preco: 95 },
  ];

  describe('filtrarLivros', () => {
    it('deve filtrar livros por título ou autor ignorando maiúsculas e minúsculas (caminho feliz)', () => {
      const porAutor = filtrarLivros(catalogoMock, 'herbert');
      expect(porAutor).toHaveLength(1);
      expect(porAutor[0].titulo).toBe('Duna');

      const porTitulo = filtrarLivros(catalogoMock, 'CÓDIGO');
      expect(porTitulo).toHaveLength(1);
      expect(porTitulo[0].id).toBe('2');
    });

    it('deve retornar lista vazia quando nenhum livro corresponder ao termo (caminho triste)', () => {
      const resultado = filtrarLivros(catalogoMock, 'Tolkien');
      expect(resultado).toHaveLength(0);
    });
  });

  describe('calcularTotalCarrinho', () => {
    it('deve calcular o valor total somando preço vezes quantidade (caminho feliz)', () => {
      const itens = [
        { id: '1', preco: 50, quantidade: 2 },
        { id: '2', preco: 30, quantidade: 1 },
      ];
      expect(calcularTotalCarrinho(itens)).toBe(130);
    });

    it('deve retornar 0 quando o carrinho estiver vazio (caminho triste)', () => {
      expect(calcularTotalCarrinho([])).toBe(0);
    });
  });

  describe('todosDigitosIguais', () => {
    it('deve identificar cartão com todos os dígitos iguais como tentativa de golpe', () => {
      expect(todosDigitosIguais('1111 1111 1111 1111')).toBe(true);
      expect(todosDigitosIguais('4444444444444444')).toBe(true);
    });

    it('deve liberar cartão com dígitos variados', () => {
      expect(todosDigitosIguais('4111 2222 3333 4444')).toBe(false);
    });
  });
});
