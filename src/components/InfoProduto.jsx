import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { API_URL } from "../Api";
import { ComentarioProduto } from "./ComentarioProduto";
import { adicionarAoCarrinho } from "../Carrinho";

const TAMANHOS = ["P", "M", "G", "GG", "XGG"];

const formatar = (valor) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function InfoProduto() {
  const { id } = useParams();
  const [produto, setProduto] = useState(null);
  const [tamanho, setTamanho] = useState("M");
  const [quantidade, setQuantidade] = useState(1);
  const [adicionado, setAdicionado] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/produtos/${id}`)
      .then((r) => r.json())
      .then(setProduto)
      .catch(() => setProduto(null));
  }, [id]);

  if (!produto) return <p className="text-white font-nunito py-10 text-center">Carregando...</p>;

  function adicionar(e) {
    e.preventDefault();
    adicionarAoCarrinho(produto, tamanho, quantidade);
    setAdicionado(true);
  }

  // props compartilhadas pelos blocos de compra (mobile e PC)
  const compra = {
    produto,
    tamanho,
    setTamanho,
    quantidade,
    setQuantidade: (valor) => {
      setQuantidade(valor);
      setAdicionado(false);
    },
    adicionado,
    onAdicionar: adicionar,
  };

  return (
    <div>
      <div className="block md:hidden">
        <InfoProdutoMobile produto={produto} compra={compra} />
      </div>

      <div className="hidden md:block">
        <InfoProdutoPC produto={produto} compra={compra} />
      </div>
    </div>
  )
}

function InfoProdutoMobile({ produto, compra }) {
  return (
    <div className="flex flex-col gap-12 py-12">
      <div className="flex gap-3">
        <img src={produto.imagem || null} alt="Imagem do Produto" className="h-57 aspect-65/76 rounded-[0.3125rem] bg-white" />
        <DetalhesProdutoMobile {...compra} />
      </div>
      <EspecificacoesMobile />
      <ComentarioProduto produto={produto} />
    </div>
  )
}

function InfoProdutoPC({ produto, compra }) {
  return (
    <div className="flex flex-col gap-12 py-20">
      <div className="flex gap-30">
        <img src={produto.imagem || null} alt="Imagem do Produto" className="h-175 aspect-6/7 rounded-[0.3125rem] bg-white" />
        <DetalhesProdutoPC {...compra} />
      </div>
      <EspecificacoesPC />
      <ComentarioProduto produto={produto} />
    </div>
  )
}

function AvisoAdicionado({ visivel, className = "" }) {
  if (!visivel) return null;
  return (
    <p className={`font-nunito text-[#76e5bc] text-center ${className}`}>
      Produto adicionado ao carrinho!{" "}
      <Link to="/carrinho" className="underline">Ver carrinho</Link>
    </p>
  );
}

function DetalhesProdutoMobile({ produto, tamanho, setTamanho, quantidade, setQuantidade, adicionado, onAdicionar }) {
  return (
    <div className="text-white w-full flex flex-col gap-3">
      <div className="flex flex-col gap-2">
        <h2 className='font-inter text-[0.875rem]'>{produto.nome}</h2>
        <div className="flex flex-col">
          <h3 className='font-bold font-inter'>{formatar(produto.preco)}</h3>
          <p className='text-[0.625rem] font-inter'>ou até <span className='font-bold'>4x de {formatar(produto.preco / 4)}</span> sem juros</p>
        </div>
      </div>

      <form className="flex flex-col gap-3" onSubmit={onAdicionar}>
        <div className="flex flex-col">
          <h3 className="text-xs font-inter">Cor:</h3>
          <div className="flex w-full justify-between items-center">
            <button type="button" className="bg-red-600 rounded-full border border-black w-4 h-4"></button>
            <button type="button" className="bg-yellow-400 rounded-full border border-black w-4 h-4"></button>
            <button type="button" className="bg-purple-800 rounded-full border border-black w-4 h-4"></button>
            <button type="button" className="bg-amber-900 rounded-full border border-black w-4 h-4"></button>
            <button type="button" className="bg-white rounded-full border border-black w-4 h-4"></button>
            <button type="button" className="bg-black rounded-full border border-black w-4 h-4"></button>
            <button type="button" className="bg-gray-500 rounded-full border border-black w-4 h-4"></button>
          </div>
        </div>

        <div className="flex justify-between items-center gap-1">
          <label htmlFor="tamanho-mobile" className="text-xs font-inter">Tamanho:</label>
          <select
            id="tamanho-mobile"
            value={tamanho}
            onChange={(e) => setTamanho(e.target.value)}
            className="text-center font-inter text-white w-[90%] rounded-full border border-lilas"
          >
            {TAMANHOS.map((t) => (
              <option key={t} value={t} className="bg-fundo">{t}</option>
            ))}
          </select>
        </div>

        <div className="flex justify-between items-center gap-1">
          <label htmlFor="quantidade-mobile" className="text-xs font-inter">Quantidade:</label>
          <input
            id="quantidade-mobile"
            type="number"
            min={1}
            value={quantidade}
            onChange={(e) => setQuantidade(Math.max(1, Number(e.target.value) || 1))}
            className="text-center font-inter text-white w-[90%] rounded-full border border-lilas"
          />
        </div>

        <button type="submit" className="bg-white rounded-[0.625rem] text-[0.625rem] font-nunito font-bold w-[90%] mx-auto text-black py-2 cursor-pointer">
          Adicionar ao Carrinho
        </button>
        <AvisoAdicionado visivel={adicionado} className="text-[0.625rem]" />
      </form>
    </div>
  )
}

function DetalhesProdutoPC({ produto, tamanho, setTamanho, quantidade, setQuantidade, adicionado, onAdicionar }) {
  return (
    <div className="text-white w-full flex flex-col gap-28">
      <div>
        <h2 className='font-inter text-[2rem]'>{produto.nome}</h2>
        <div className="flex items-end gap-2">
          <h3 className='text-4xl font-inter'>{formatar(produto.preco)}</h3>
          <p className='text-xl font-inter'>ou até <span className='font-bold'>4x de {formatar(produto.preco / 4)}</span> sem juros</p>
        </div>
      </div>

      <form className="flex flex-col gap-12" onSubmit={onAdicionar}>
        <div className="flex justify-between items-center border-b-2 border-white pb-2">
          <h3 className="text-2xl font-inter">Cor:</h3>
          <div className="flex w-86 justify-between items-center">
            <button type="button" className="bg-red-600 rounded-full border border-black w-8 h-8"></button>
            <button type="button" className="bg-yellow-400 rounded-full border border-black w-8 h-8"></button>
            <button type="button" className="bg-purple-800 rounded-full border border-black w-8 h-8"></button>
            <button type="button" className="bg-amber-900 rounded-full border border-black w-8 h-8"></button>
            <button type="button" className="bg-white rounded-full w-8 border border-black h-8"></button>
            <button type="button" className="bg-black rounded-full w-8 border border-black h-8"></button>
            <button type="button" className="bg-gray-500 rounded-full border border-black w-8 h-8"></button>
          </div>
        </div>

        <div className="flex justify-between items-center border-b-2 border-white pb-2">
          <h3 className="text-2xl font-inter">Tamanho:</h3>
          <div className="flex w-86 justify-between items-center">
            {TAMANHOS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTamanho(t)}
                className={`font-nunito text-center px-3 rounded-[0.3125rem] cursor-pointer ${tamanho === t ? "bg-lilas font-bold" : ""}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-20 items-center">
          <label htmlFor="quantidade-pc" className="text-2xl font-inter">Quantidade:</label>
          <input
            id="quantidade-pc"
            type="number"
            min={1}
            value={quantidade}
            onChange={(e) => setQuantidade(Math.max(1, Number(e.target.value) || 1))}
            className="border-lilas border-3 font-inter text-2xl w-40 text-center py-1 rounded-[0.625rem]"
          />
        </div>

        <div className="flex flex-col gap-3">
          <button type="submit" className="bg-white rounded-[0.625rem] text-2xl font-nunito font-bold w-80 mx-auto text-black py-3 cursor-pointer">
            Adicionar ao Carrinho
          </button>
          <AvisoAdicionado visivel={adicionado} />
        </div>
      </form>
    </div>
  )
}

function EspecificacoesMobile() {
  return (
    <div>
      <h2 className="font-nunito font-bold text-xl text-white mb-3">Medidas e Especificações</h2>
      <div className="flex flex-col gap-3">
        <img src="/medidas.png" alt="Tabela de medidas" className="h-52 aspect-101/56" />
        <div className="flex flex-col gap-1">
          <p className="text-[0.6875rem] font-nunito font-bold text-white"><span className="text-lilas">Percentual de encolhimento pós lavagem: </span>Não encolhe</p>
          <p className="text-[0.6875rem] font-nunito font-bold text-white"><span className="text-lilas">Atenção: </span>As medidas podem variar um pouco, até 3cm pra mais ou pra menos, mas nada que mude o quanto ela vai ficar legal em você!</p>
        </div>
      </div>
    </div>
  )
}
function EspecificacoesPC() {
  return (
    <div>
      <h2 className="font-nunito font-bold text-4xl text-white mb-5">Medidas e Especificações</h2>
      <div className="flex gap-5">
        <img src="/medidas.png" alt="Tabela de medidas" className="w-200" />
        <div className="w-120 flex flex-col gap-12">
          <p className="text-2xl font-nunito font-bold text-white"><span className="text-lilas">Percentual de encolhimento pós lavagem: </span>Não encolhe</p>
          <p className="text-2xl font-nunito font-bold text-white"><span className="text-lilas">Atenção: </span>As medidas podem variar um pouco, até 3cm pra mais ou pra menos, mas nada que mude o quanto ela vai ficar legal em você!</p>
        </div>
      </div>
    </div>
  )
}
