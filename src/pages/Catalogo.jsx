import { useState, useEffect } from 'react';
import ProdutoCard from '../components/ProdutoCard';
import FormularioProduto from '../components/FormularioProduto';
import './Catalogo.css';

export default function Catalogo() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  // Simulação de requisição de API usando useEffect
  useEffect(() => {
    const carregarProdutosMock = () => {
      setTimeout(() => {
        const dadosMockados = [
          {
            id: 1,
            nome: 'Mouse Gamer Wireless',
            preco: 150.00,
            imagem: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400',
            descricao: 'Mouse ergonômico com sensor óptico de alta precisão de 16000 DPI.'
          },
          {
            id: 2,
            nome: 'Monitor UltraWide 29"',
            preco: 1200.00,
            imagem: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400',
            descricao: 'Painel IPS com resolução Full HD e taxa de atualização de 75Hz.'
          },
          {
            id: 3,
            nome: 'Headset Surround 7.1',
            preco: 280.00,
            imagem: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400',
            descricao: 'Almofadas macias em couro sintético e microfone com cancelamento de ruído.'
          }
        ];

        setProdutos(dadosMockados);
        setCarregando(false);
      }, 2000); // Simula atraso de 2 segundos de rede
    };

    carregarProdutosMock();
  }, []);

  // Função para adicionar novo produto vindo do formulário
  const handleAdicionarProduto = (novoProduto) => {
    setProdutos((prevProdutos) => [novoProduto, ...prevProdutos]);
  };

  return (
    <div className="catalogo-container">
      <header className="catalogo-header">
        <h1>Catálogo de Produtos</h1>
      </header>

      <main className="catalogo-conteudo">
        <section className="secao-formulario">
          <FormularioProduto onAdicionarProduto={handleAdicionarProduto} />
        </section>

        <section className="secao-produtos">
          <h2>Produtos Cadastrados</h2>
          
          {carregando ? (
            <div className="status-carregando">
              <p>Carregando produtos...</p>
            </div>
          ) : produtos.length === 0 ? (
            <p className="lista-vazia">Nenhum produto cadastrado no momento.</p>
          ) : (
            <div className="grid-produtos">
              {produtos.map((produto) => (
                <ProdutoCard
                  key={produto.id}
                  nome={produto.nome}
                  preco={produto.preco}
                  imagem={produto.imagem}
                  descricao={produto.descricao}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}