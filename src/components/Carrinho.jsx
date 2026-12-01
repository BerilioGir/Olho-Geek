import { Link } from "react-router-dom";
import { LuTrash2 } from "react-icons/lu";
import { useCarrinho, atualizarItem, removerItem } from "../Carrinho";

const TAMANHOS = ["P", "M", "G", "GG", "XGG"];

const formatar = (valor) =>
    valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function Carrinho() {
    const itens = useCarrinho();

    const subtotal = itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
    const total = subtotal; // aqui entram frete/desconto no futuro

    return (
        <div className="flex flex-col md:flex-row md:min-h-[70vh] py-12 md:py-20">
            <ListaCompras itens={itens} />

            {/* divisória vertical (só no PC) */}
            <div className="hidden md:block w-px bg-white/60 mx-10"></div>
            {/* divisória horizontal (só no mobile) */}
            <div className="md:hidden h-px bg-white/60 my-10"></div>

            <ResumoPedido subtotal={subtotal} total={total} vazio={itens.length === 0} />
        </div>
    );
}

function ListaCompras({ itens }) {
    return (
        <section className="flex flex-col gap-10 md:flex-1">
            <h1 className="font-nunito text-white text-[2rem]">Minhas compras</h1>

            {itens.length === 0 && (
                <div className="flex flex-col gap-4 items-start">
                    <p className="font-nunito text-white">Seu carrinho está vazio.</p>
                    <Link
                        to="/"
                        className="font-nunito text-white border-2 border-lilas rounded-[0.5625rem] px-4 py-1"
                    >
                        Ver produtos
                    </Link>
                </div>
            )}

            <ul className="flex flex-col gap-10">
                {itens.map((item) => (
                    <ItemCarrinho key={item.chave} item={item} />
                ))}
            </ul>
        </section>
    );
}

function ItemCarrinho({ item }) {
    return (
        <li className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
            <div className="flex gap-6 sm:flex-1">
                <Link to={`/produto/${item.produtoId}`} className="shrink-0">
                    <img
                        src={item.imagem || null}
                        alt={item.nome}
                        className="w-32 h-38.5 rounded-[0.625rem] bg-white object-cover"
                    />
                </Link>
                <div className="flex flex-col gap-2 text-white font-nunito">
                    <h3 className="font-bold text-xl">{item.nome}</h3>
                    <p className="text-xl">{formatar(item.preco)}</p>
                </div>
            </div>


            <div className="flex items-start gap-5">
                {item.tamanho !== "" && (
                    <div className="flex flex-col items-center gap-1">
                        <label htmlFor={`tamanho-${item.chave}`} className="text-xs font-nunito text-white">
                            Tamanho
                        </label>
                        <select
                            id={`tamanho-${item.chave}`}
                            value={item.tamanho}
                            onChange={(e) => atualizarItem(item.chave, { tamanho: e.target.value })}
                            className="w-20 h-10 rounded-[0.3125rem] bg-gray-300 text-black text-center font-nunito"
                        >
                            {TAMANHOS.map((t) => (
                                <option key={t} value={t}>{t}</option>
                            ))}
                        </select>
                    </div>
                )}
                <div className="flex flex-col items-center gap-1">
                    <label htmlFor={`quantidade-${item.chave}`} className="text-xs font-nunito text-white">
                        Quantidade
                    </label>
                    <input
                        id={`quantidade-${item.chave}`}
                        type="number"
                        min={1}
                        value={item.quantidade}
                        onChange={(e) =>
                            atualizarItem(item.chave, {
                                quantidade: Math.max(1, Number(e.target.value) || 1),
                            })
                        }
                        className="w-20 h-10 rounded-[0.3125rem] bg-gray-300 text-black text-center font-nunito"
                    />
                </div>

                <button
                    type="button"
                    onClick={() => removerItem(item.chave)}
                    aria-label={`Remover ${item.nome} do carrinho`}
                    className="text-white mt-5 p-1 cursor-pointer hover:text-red-500 transition"
                >
                    <LuTrash2 size="2rem" />
                </button>
            </div>
        </li>
    );
}

function ResumoPedido({ subtotal, total, vazio }) {
    return (
        <aside className="flex flex-col gap-6 md:w-[34%] font-nunito text-white">
            <h2 className="text-2xl">Resumo do Pedido</h2>

            <div className="flex flex-col gap-8">
                <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>{formatar(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                    <span>Total</span>
                    <span className="text-[#76e5bc]">{formatar(total)}</span>
                </div>
            </div>

            <div className="h-px bg-white/60 mt-8"></div>

            <div className="flex gap-6 mt-2">
                <Link
                    to="/"
                    className="flex-1 h-10 flex items-center justify-center border border-white rounded-[0.1875rem] text-sm"
                >
                    Voltar para a loja
                </Link>
                <button
                    type="button"
                    disabled={vazio}
                    className="flex-1 h-10 bg-[#76e5bc] text-black rounded-[0.1875rem] text-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Finalizar compra
                </button>
            </div>
        </aside>
    );
}
