import { useEffect, useState } from "react"
import { API_URL } from "../Api"
import { Link } from "react-router-dom"

export function Destaque() {
    return (
        <div>
            <div className="block md:hidden">
                <DestaqueMobile />
                <div className="h-px w-[75%] bg-white m-auto"></div>
            </div>

            <div className="hidden md:block">
                <DestaquePC />
                <div className="h-px w-[75%] bg-white m-auto"></div>
            </div>
        </div>
    )
}

function DestaqueMobile() {
    return (
        <div className="px-[5%] py-12">
            <BannerDestaqueMobile />
        </div>
    )
}

function BannerDestaqueMobile() {
    return (
        <>
            <img src="./bannerolhogeek.png" alt="" className="w-full aspect-10/7 rounded-[0.625rem] bg-white" />
        </>
    )
}

function sortearDestaques(produtos) {
    const disponiveis = produtos.filter(
        produto => produto.destaque === true
    )

    const sorteados = []

    while (sorteados.length < 3 && disponiveis.length > 0) {
        const indice = Math.floor(Math.random() * disponiveis.length)

        sorteados.push(disponiveis[indice])
        disponiveis.splice(indice, 1)
    }

    return sorteados
}

function DestaquePC() {

    const [destaques, setDestaques] = useState([])

    useEffect(() => {
        fetch(`${API_URL}/produtos`)
            .then(resposta => resposta.json())
            .then(dados => setDestaques(sortearDestaques(dados)))
            .catch(erro => console.log(erro))
    }, [])

    return (
        <div className="grid grid-cols-[repeat(3,20rem)] gap-x-30 gap-y-19 py-20 justify-between">
            <div className="col-span-3">
                <BannerDestaquePC />
            </div>
            {destaques.map(produto => (
                <ProdutoDestaque
                    key={produto.id}
                    produto={produto}
                />
            ))}
        </div>
    )
}

function BannerDestaquePC() {
    return (
        <>
            <img src="./bannerolhogeek.png" alt="" className="w-full aspect-25/9 rounded-[0.625rem] bg-white" />
        </>
    )
}

function ProdutoDestaque({ produto }) {
    return (
        <Link to={`/produto/${produto.id}`}>
            <div className="h-95 w-80 rounded-[0.625rem] bg-white overflow-hidden">
                {produto.imagem ? (
                    <img
                        src={produto.imagem}
                        alt={produto.nome}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="flex items-center justify-center h-full text-black font-nunito">
                        {produto.nome}
                    </div>
                )}
            </div>
        </Link>
    )
}