import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useParams } from "react-router-dom";
import { API_URL } from "../Api";
import { ComentarioProduto } from "./ComentarioProduto";
import { adicionarAoCarrinho } from "../Carrinho";

const TAMANHOS = ["P", "M", "G", "GG", "XGG"];

function possuiTamanho(produto) {
  return produto.categoria !== "Posters" &&
    produto.categoria !== "Acessórios"
}

const CORES = {
  Vermelho: "bg-red-600",
  Amarelo: "bg-yellow-400",
  Roxo: "bg-purple-800",
  Marrom: "bg-amber-900",
  Branco: "bg-white",
  Preto: "bg-black",
  Cinza: "bg-gray-500",
  Azul: "bg-blue-600",
  Verde: "bg-green-600"
}


const formatar = (valor) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function InfoProduto() {
  const { id } = useParams();
  const [produto, setProduto] = useState(null);
  const [tamanho, setTamanho] = useState("");
  const [cor, setCor] = useState("");
  const { watch, setValue } = useForm({
    defaultValues: {
      quantidade: 1
    }
  });
  const quantidade = watch("quantidade");
  const [adicionado, setAdicionado] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/produtos/${id}`)
      .then((r) => r.json())
      .then((dados) => {
        setProduto(dados);
        setTamanho(dados.tamanhos?.[0] || "");
        setCor(dados.cores?.[0] || "");
      })
      .catch(() => setProduto(null));
  }, [id]);

  if (!produto) return <p className="text-white font-nunito py-10 text-center">Carregando...</p>;

  function adicionar(e) {
    e.preventDefault();
    adicionarAoCarrinho(produto, possuiTamanho(produto) ? tamanho : "", quantidade);
    setAdicionado(true);
  }

  // props compartilhadas pelos blocos de compra (mobile e PC)
  const compra = {
    produto,
    tamanho,
    setTamanho,
    cor,
    setCor,
    quantidade,
    setQuantidade: (valor) => {
      setValue("quantidade", valor);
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
      {possuiTamanho(produto) && <EspecificacoesMobile />}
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
      {possuiTamanho(produto) && <EspecificacoesPC />}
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

function DetalhesProdutoMobile({ produto, tamanho, setTamanho, cor, setCor, quantidade, setQuantidade, adicionado, onAdicionar }) {
  const precoTotal = produto.preco * quantidade;

  return (
    <div className="text-white w-full flex flex-col gap-3">
      <div className="flex flex-col gap-2">
        <h2 className='font-inter text-[0.875rem]'>{produto.nome}</h2>
        <div className="flex flex-col">
          <h3 className='font-bold font-inter'>{formatar(precoTotal)}</h3>
          <p className='text-[0.625rem] font-inter'>ou até <span className='font-bold'>4x de {formatar(precoTotal / 4)}</span> sem juros</p>
        </div>
        <div>
          <p className="font-inter text-[0.625rem]">{produto.genero}</p>
          <h3 className="font-inter text-xs font-bold">{produto.referencia}</h3>
        </div>
      </div>

      <form className="flex flex-col gap-3" onSubmit={onAdicionar}>
        <div className="flex flex-col">
          <h3 className="text-xs font-inter">Cor:</h3>
          <div className="flex w-full gap-2 flex-wrap items-center">
            {(produto.cores || []).map(c => (
              <button
                key={c}
                type="button"
                title={c}
                onClick={() => setCor(c)}
                className={`${CORES[c]} rounded-full border border-black w-4 h-4 cursor-pointer
            ${cor === c ? "ring-2 ring-lilas ring-offset-2 ring-offset-fundo" : ""}`}
              />
            ))}
          </div>
        </div>

        {possuiTamanho(produto) && (
          <div className="flex justify-between items-center gap-1">
            <label htmlFor="tamanho-mobile" className="text-xs font-inter">Tamanho:</label>
            <select
              id="tamanho-mobile"
              value={tamanho}
              onChange={(e) => setTamanho(e.target.value)}
              className="text-center font-inter text-white w-[90%] rounded-full border border-lilas"
            >
              {TAMANHOS.map((t) => (
                <option
                  key={t}
                  value={t}
                  disabled={!(produto.tamanhos || []).includes(t)}
                  className="bg-fundo disabled:text-gray-500"
                >
                  {t}
                </option>
              ))}
            </select>
          </div>
        )}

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

function DetalhesProdutoPC({ produto, tamanho, setTamanho, cor, setCor, quantidade, setQuantidade, adicionado, onAdicionar }) {
  const precoTotal = produto.preco * quantidade;

  return (
    <div className="text-white w-full flex flex-col gap-28">
      <div>
        <h2 className='font-inter text-[2rem]'>{produto.nome}</h2>
        <div className="flex items-end gap-2">
          <h3 className='text-4xl font-inter'>{formatar(precoTotal)}</h3>
          <p className='text-xl font-inter'>ou até <span className='font-bold'>4x de {formatar(precoTotal / 4)}</span> sem juros</p>
        </div>
        <div className="mt-3">
          <p className="font-inter text-base">{produto.genero}</p>
          <h3 className="font-inter text-2xl font-bold">{produto.referencia}</h3>
        </div>
      </div>

      <form className="flex flex-col gap-12" onSubmit={onAdicionar}>
        <div className="flex justify-between items-center border-b-2 border-white pb-2">
          <h3 className="text-2xl font-inter">Cor:</h3>
          <div className="flex w-86 justify-end gap-4 flex-wrap items-center">
            {(produto.cores || []).map(c => (
              <button
                key={c}
                type="button"
                title={c}
                onClick={() => setCor(c)}
                className={`${CORES[c]} rounded-full border border-black w-8 h-8 cursor-pointer
            ${cor === c ? "ring-2 ring-lilas ring-offset-2 ring-offset-fundo" : ""}`}
              />
            ))}
          </div>
        </div>

        {possuiTamanho(produto) && (
          <div className="flex justify-between items-center border-b-2 border-white pb-2">
            <h3 className="text-2xl font-inter">Tamanho:</h3>
            <div className="flex w-86 justify-between items-center">
              {TAMANHOS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTamanho(t)}
                  disabled={!(produto.tamanhos || []).includes(t)}
                  className={`font-nunito text-center px-3 rounded-[0.3125rem]
             ${tamanho === t ? "bg-lilas font-bold" : ""}
             disabled:text-gray-500 disabled:cursor-not-allowed
             enabled:cursor-pointer`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        )}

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
