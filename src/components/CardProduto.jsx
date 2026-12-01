import { useState, useEffect } from "react";
import { FaHeart } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import { Link } from "react-router-dom";
import { FaStar, FaRegStar } from "react-icons/fa";
import { contaAtual } from "./TelaLogin";
import { API_URL } from "../Api";

export function consultarFavoritos() {
    return JSON.parse(localStorage.getItem("favoritos")) || []
}

function alternarFavorito(id) {
    let favoritos = consultarFavoritos()

    if (favoritos.includes(id)) {
        favoritos = favoritos.filter(item => item !== id)
    } else {
        favoritos.push(id)
    }

    localStorage.setItem("favoritos", JSON.stringify(favoritos))

    window.dispatchEvent(new Event("favoritosAlterados"))
}

export function CardProduto({ produto }) {
    const [favorito, setFavorito] = useState(
        consultarFavoritos().includes(produto.id)
    )

    useEffect(() => {
        function atualizar() {
            setFavorito(consultarFavoritos().includes(produto.id))
        }

        window.addEventListener("favoritosAlterados", atualizar)

        return () => {
            window.removeEventListener("favoritosAlterados", atualizar)
        }
    }, [produto.id])

    const admin = contaAtual() === "admin"
    const destaque = produto.destaque === true
    const [salvando, setSalvando] = useState(false)

    async function alternarDestaque() {
        if (contaAtual() !== "admin" || salvando) return

        setSalvando(true)

        try {
            const resposta = await fetch(`${API_URL}/produtos/${produto.id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    destaque: !destaque
                })
            })

            if (!resposta.ok) {
                throw new Error("Erro ao alterar destaque")
            }

            const produtoAtualizado = await resposta.json()

            window.dispatchEvent(
                new CustomEvent("destaquesAlterados", {
                    detail: produtoAtualizado
                })
            )

        } catch (erro) {
            alert("Não foi possível alterar o destaque.")
            console.log(erro.message)
        } finally {
            setSalvando(false)
        }
    }

    return (
        <div className="flex flex-col w-66 gap-1">

            <div tabIndex={0} className="bg-white w-66 h-78.5 rounded-lg group relative overflow-hidden">
                {produto.imagem && (
                    <img src={produto.imagem} alt={produto.nome} className="absolute inset-0 w-full h-full object-cover" />
                )}

                <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 pointer-events-none transition duration-300 group-focus-within:opacity-100 group-focus-within:pointer-events-auto md:group-hover:opacity-100 md:group-hover:pointer-events-auto">
                    <div className="flex items-center gap-2">
                        <Link to={`/produto/${produto.id}`} className="rounded-lg bg-green-600 px-4 py-3 transition hover:bg-green-800 cursor-pointer text-sm font-bold text-white font-nunito">Visualizar produto</Link>
                        {/* Alterar Funcionamento quando aplicar React*/}
                        {admin ? (
                            <button
                                type="button"
                                onClick={alternarDestaque}
                                disabled={salvando}
                                title={destaque ? "Remover destaque" : "Destacar produto"}
                                className={`flex h-11 w-11 items-center justify-center rounded-lg bg-white transition cursor-pointer ${destaque ? "text-yellow-500" : "text-black hover:text-yellow-500"}`}>
                                {destaque ? <FaStar size={24} /> : <FaRegStar size={24} />}
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={() => alternarFavorito(produto.id)}
                                className={`flex h-11 w-11 items-center justify-center rounded-lg bg-white transition cursor-pointer ${favorito ? "text-red-500" : "text-black hover:bg-red-500 hover:text-white"}`}>
                                {favorito ? <FaHeart size={24} /> : <CiHeart size={28} />}
                            </button>
                        )}

                    </div>
                </div>
            </div>
            <div className="flex flex-col items-start flex-1">
                <h4 className="text-white font-nunito w-40">{produto.nome}</h4>
                <p className="text-right text-white font-nunito font-extrabold text-2xl mt-auto">{produto.preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</p>
            </div>
        </div>
    )
}