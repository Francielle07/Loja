import './ProdutoCard.css';

export default function ProdutoCard({ nome, preco, imagem, descricao }) {
  // Trata imagem padrão caso o usuário não informe uma URL
  const imagemPadrao = 'https://via.placeholder.com/250x180?text=Sem+Imagem';

  return (
    <div className="produto-card">
      <img 
        src={imagem || imagemPadrao} 
        alt={nome} 
        className="produto-imagem" 
      />
      <div className="produto-info">
        <h3 className="produto-nome">{nome}</h3>
        <p className="produto-descricao">{descricao}</p>
        <span className="produto-preco">
          R$ {Number(preco).toFixed(2).replace('.', ',')}
        </span>
      </div>
    </div>
  );
}