import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { API_URL } from "../api";
import { ComentarioProduto } from "./ComentarioProduto";
import { ListaAvaliacoes } from "./ListaAvaliacoes";

export function InfoProduto() {
  const { id } = useParams();
  const [produto, setProduto] = useState(null);
  const [recarregar, setRecarregar] = useState(0);

  useEffect(() => {
  fetch(`${API_URL}/produtos/${id}`)
    .then((r) => {
      if (!r.ok) throw new Error("Status " + r.status);
      return r.json();
    })
    .then(setProduto)
    .catch((e) => console.error("Erro ao buscar produto:", e, "id:", id, "API_URL:", API_URL));
}, [id]);

  if (!produto) return <p className="text-white font-nunito py-10 text-center">Carregando...</p>;

  return (
    <div>
      <div className="block md:hidden">
        <InfoProdutoMobile produto={produto} />
      </div>

      <div className="hidden md:block">
        <InfoProdutoPC produto={produto} />
      </div>
    </div>
  )
}

function InfoProdutoMobile({ produto, recarregar, setRecarregar }) {
  return (
    <div className="flex flex-col gap-12 py-12">
      <div className="flex gap-3">
        <img src={produto.imagem || null} alt="Imagem do Produto" className="h-57 aspect-65/76 rounded-[0.3125rem] bg-white" />
        <InfoProdutoMobile produto={produto} recarregar={recarregar} setRecarregar={setRecarregar} />
      </div>
      <EspecificacoesMobile />
      <ComentarioProduto produto={produto} />
    </div>
  )
}

function InfoProdutoPC({ produto, recarregar, setRecarregar }) {
  return (
    <div className="flex flex-col gap-12 py-20">
      <div className="flex gap-30">
        <img src={produto.imagem || null} alt="Imagem do Produto" className="h-175 aspect-6/7 rounded-[0.3125rem] bg-white" />
        <InfoProdutoPC produto={produto} recarregar={recarregar} setRecarregar={setRecarregar} />
      </div>
      <EspecificacoesPC />
      <ComentarioProduto produto={produto} />
    </div>
  )
}

function DetalhesProdutoMobile() {
  return (
    <div className="text-white w-full flex flex-col gap-3">
      <div className="flex flex-col gap-2">
        <h2 className='font-inter text-[0.875rem]'>Nome Produto</h2>
        <div className="flex flex-col">
          <h3 className='font-bold font-inter'>R$ 85,00</h3>
          <p className='text-[0.625rem] font-inter'>ou até <span className='font-bold'>4x de 28,33</span> sem juros</p>
        </div>
      </div>

      <form className="flex flex-col gap-3">
        <div className="flex flex-col">
          <h3 className="text-xs font-inter">Cor:</h3>
          <div className="flex w-full justify-between items-center">
            <button className="bg-red-600 rounded-full border border-black w-4 h-4"></button>
            <button className="bg-yellow-400 rounded-full border border-black w-4 h-4"></button>
            <button className="bg-purple-800 rounded-full border border-black w-4 h-4"></button>
            <button className="bg-amber-900 rounded-full border border-black w-4 h-4"></button>
            <button className="bg-white rounded-full border border-black w-4 h-4"></button>
            <button className="bg-black rounded-full border border-black w-4 h-4"></button>
            <button className="bg-gray-500 rounded-full border border-black w-4 h-4"></button>
          </div>
        </div>

        <div className="flex justify-between items-center gap-1">
          <label htmlFor="" className="text-xs font-inter">Tamanho:</label>
          <select className="text-center font-inter text-white w-[90%] rounded-full border border-lilas">
            <option value="p" className="bg-fundo">P</option>
            <option value="m" className="bg-fundo">M</option>
            <option value="g" className="bg-fundo">G</option>
            <option value="gg" className="bg-fundo">GG</option>
            <option value="xgg" className="bg-fundo">XGG</option>
          </select>
        </div>

        <div className="flex justify-between items-center gap-1">
          <label htmlFor="" className="text-xs font-inter">Quantidade:</label>
          <input type="number" className="text-center font-inter text-white w-[90%] rounded-full border border-lilas" />
        </div>
      </form>

      <button className="bg-white rounded-[0.625rem] text-[0.625rem] font-nunito font-bold w-[90%] mx-auto text-black py-2">
        Adicionar ao Carrinho
      </button>
      
    </div>
  )
}

function DetalhesProdutoPC() {
  return (
    <div className="text-white w-full flex flex-col gap-28">
      <div>
        <h2 className='font-inter text-[2rem]'>Nome Produto</h2>
        <div className="flex items-end gap-2">
          <h3 className='text-4xl font-inter'>R$ 85,00</h3>
          <p className='text-xl font-inter'>ou até <span className='font-bold'>4x de 28,33</span> sem juros</p>
        </div>
      </div>

      <form className="flex flex-col gap-12">
        <div className="flex justify-between items-center border-b-2 border-white pb-2">
          <h3 className="text-2xl font-inter">Cor:</h3>
          <div className="flex w-86 justify-between items-center">
            <button className="bg-red-600 rounded-full border border-black w-8 h-8"></button>
            <button className="bg-yellow-400 rounded-full border border-black w-8 h-8"></button>
            <button className="bg-purple-800 rounded-full border border-black w-8 h-8"></button>
            <button className="bg-amber-900 rounded-full border border-black w-8 h-8"></button>
            <button className="bg-white rounded-full w-8 border border-black h-8"></button>
            <button className="bg-black rounded-full w-8 border border-black h-8"></button>
            <button className="bg-gray-500 rounded-full border border-black w-8 h-8"></button>
          </div>
        </div>



        <div className="flex justify-between items-center border-b-2 border-white pb-2">
          <h3 className="text-2xl font-inter">Tamanho:</h3>
          <div className="flex w-86 justify-between items-center">
            <button className="font-nunito text-center px-3">P</button>
            <button className="font-nunito text-center px-3">M</button>
            <button className="font-nunito text-center px-3">G</button>
            <button className="font-nunito text-center px-3">GG</button>
            <button className="font-nunito text-center px-3">XGG</button>
          </div>
        </div>

        <div className="flex gap-20 items-center">
          <label htmlFor="" className="text-2xl font-inter">Quantidade:</label>
          <input type="number" className="border-lilas border-3 font-inter text-2xl w-40 text-center py-1 rounded-[0.625rem]" />
        </div>
      </form>

      <button className="bg-white rounded-[0.625rem] text-2xl font-nunito font-bold w-80 mx-auto text-black py-3">
        Adicionar ao Carrinho
      </button>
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