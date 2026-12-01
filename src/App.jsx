import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout/Layout';
import { RotaPrivada } from './routes/RotaPrivada';
import { Livros } from './pages/Livros/Livros';
import { DetalheLivro } from './pages/DetalheLivro/DetalheLivro';
import { Carrinho } from './pages/Carrinho/Carrinho';
import { Pagamento } from './pages/Pagamento/Pagamento';
import { Sucesso } from './pages/Sucesso/Sucesso';
import { Falha } from './pages/Falha/Falha';
import { NaoEncontrada } from './pages/NaoEncontrada/NaoEncontrada';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/livros" replace />} />
        <Route path="/livros" element={<Livros />} />
        <Route path="/livros/:id" element={<DetalheLivro />} />
        <Route path="/carrinho" element={<Carrinho />} />
        <Route
          path="/pagamento"
          element={
            <RotaPrivada>
              <Pagamento />
            </RotaPrivada>
          }
        />
        <Route path="/sucesso" element={<Sucesso />} />
        <Route path="/falha" element={<Falha />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Route>
    </Routes>
  );
}
