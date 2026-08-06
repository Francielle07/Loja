import { useState } from 'react';
import './FormularioProduto.css';

export default function FormularioProduto({ onAdicionarProduto }) {
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [imagem, setImagem] = useState('');
  const [descricao, setDescricao] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validação básica dos campos obrigatórios
    if (!nome || !preco || !descricao) {
      alert('Por favor, preencha todos os campos obrigatórios!');
      return;
    }

    const novoProduto = {
      id: Date.now(), // Gera um ID único simples
      nome,
      preco: parseFloat(preco),
      imagem,
      descricao
    };

    onAdicionarProduto(novoProduto);

    // Limpa os campos do formulário
    setNome('');
    setPreco('');
    setImagem('');
    setDescricao('');
  };

  return (
    <form className="formulario-produto" onSubmit={handleSubmit}>
      <h2>Cadastrar Novo Produto</h2>

      <div className="campo">
        <label htmlFor="nome">Nome do Produto *</label>
        <input
          id="nome"
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Ex: Teclado Mecânico"
        />
      </div>

      <div className="campo">
        <label htmlFor="preco">Preço (R$) *</label>
        <input
          id="preco"
          type="number"
          step="0.01"
          value={preco}
          onChange={(e) => setPreco(e.target.value)}
          placeholder="Ex: 199.90"
        />
      </div>

      <div className="campo">
        <label htmlFor="imagem">URL da Imagem (opcional)</label>
        <input
          id="imagem"
          type="url"
          value={imagem}
          onChange={(e) => setImagem(e.target.value)}
          placeholder="https://exemplo.com/imagem.jpg"
        />
      </div>

      <div className="campo">
        <label htmlFor="descricao">Descrição *</label>
        <textarea
          id="descricao"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          placeholder="Descreva as principais características do produto..."
          rows="3"
        />
      </div>

      <button type="submit" className="btn-salvar">Cadastrar Produto</button>
    </form>
  );
}