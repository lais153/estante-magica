# Estante Mágica — Livraria Virtual

Aplicação SPA de e-commerce de livros desenvolvida em React com Vite para o Projeto de Recuperação do Módulo 02 (Front-End React).

## Problema Resolvido
Permite que clientes naveguem por um catálogo de livros consumido via API REST simulada, filtrem títulos ou autores em tempo real, visualizem detalhes, gerenciem quantidades no carrinho com controle de estoque e finalizem a compra com validação de pagamento.

## Tecnologias Utilizadas
- **React + Vite**
- **React Router DOM** (rotas dinâmicas, layout com Outlet, rota privada e página 404)
- **Context API + Custom Hook** (\CarrinhoContext\ e \useCarrinho\)
- **React Hook Form + Zod** (validação do formulário de pagamento)
- **CSS Modules** (estilização modular e responsiva mobile-first)
- **JSON Server** (API REST simulada na porta 3001)
- **Vitest + React Testing Library** (testes unitários)

## Como Executar o Projeto

1. Instale as dependências:
\\\ash
npm install
\\\

2. Em um terminal, inicie a API simulada:
\\\ash
npm run api
\\\

3. Em outro terminal, inicie a aplicação front-end:
\\\ash
npm run dev
\\\

4. Para executar os testes unitários:
\\\ash
npm test
\\\

5. Para gerar a versão de produção:
\\\ash
npm run build
\\\

## Melhorias Futuras
- Persistência do carrinho no \localStorage\.
- Filtro por categoria e ordenação por preço.
- Alternância entre tema claro e escuro.