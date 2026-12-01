import { useEffect, useState } from "react";
import { CardProduto, consultarFavoritos } from "./CardProduto";
import { API_URL } from "../Api";
import { SeletorPagina } from "./Produtos";

export function LDesejos() {
    const [produtos, setProdutos] = useState([]);
    const [erro, setErro] = useState(false);
    const [favoritos, setFavoritos] = useState(consultarFavoritos());

    useEffect(() => {
        fetch(`${API_URL}/produtos`)
            .then((resposta) => resposta.json())
            .then((dados) => setProdutos(dados))
            .catch(() => setErro(true));
    }, []);

    useEffect(() => {
        function atualizar() {
            setFavoritos(consultarFavoritos())
        }

        window.addEventListener("favoritosAlterados", atualizar)

        return () => {
            window.removeEventListener("favoritosAlterados", atualizar)
        }
    }, [])

    const produtosFavoritos = produtos.filter(
        produto => favoritos.includes(produto.id)
    )

    return (
        <div>
            {erro && (
                <p className="text-center text-white font-nunito py-6">
                    Não foi possível carregar os produtos. A API está rodando? (npm run api)
                </p>
            )}

            <div className="block md:hidden">
                <ProdutosMobile produtos={produtosFavoritos} />
            </div>

            <div className="hidden md:block">
                <ProdutosPC produtos={produtosFavoritos} />
            </div>
        </div>
    )
}

function ProdutosMobile({ produtos }) {
    const [pagina, setPagina] = useState(1)
    const produtosPorPagina = 6

    const totalPaginas = Math.ceil(produtos.length / produtosPorPagina)

    const inicio = (pagina - 1) * produtosPorPagina
    const fim = inicio + produtosPorPagina

    const produtosPagina = produtos.slice(inicio, fim)

    useEffect(() => {
        if (pagina > totalPaginas) {
            setPagina(Math.max(1, totalPaginas))
        }
    }, [pagina, totalPaginas])

    return (
        <div className="flex flex-col gap-10 items-center py-12">
            <h1 className="text-[2rem] font-nunito text-white font-bold">Lista de Desejos</h1>
            {produtos.length > 0 ? (
                <GridProdutosMobile produtos={produtosPagina} />
            ) : (
                <p className="text-white text-center font-nunito">
                    Sua lista de desejos está vazia.
                </p>
            )}
            <SeletorPagina
                pagina={pagina}
                setPagina={setPagina}
                totalPaginas={totalPaginas}
            />
        </div>
    )
}

function GridProdutosMobile({ produtos }) {
    return (
        <div className="grid grid-cols-1 gap-y-15">
            {produtos.map((produto) => (
                <CardProduto key={produto.id} produto={produto} />
            ))}
        </div>
    )
}



function ProdutosPC({ produtos }) {
    const [pagina, setPagina] = useState(1)
    const produtosPorPagina = 16

    const totalPaginas = Math.ceil(produtos.length / produtosPorPagina)

    const inicio = (pagina - 1) * produtosPorPagina
    const fim = inicio + produtosPorPagina

    const produtosPagina = produtos.slice(inicio, fim)

    useEffect(() => {
        if (pagina > totalPaginas) {
            setPagina(Math.max(1, totalPaginas))
        }
    }, [pagina, totalPaginas])

    return (
        <div className="py-20 flex flex-col gap-9">
            <div className="flex items-center justify-between">
                <h1 className="text-[2rem] font-nunito text-white font-bold">Lista de Desejos</h1>
                <select name="" id="" className="font-nunito text-2xl text-white border-2 rounded-[0.5625rem] border-lilas px-2">
                    <option value="">Filtrar</option>
                </select>
            </div>
            {produtos.length > 0 ? (
                <GridProdutosPC produtos={produtosPagina} />
            ) : (
                <p className="text-white text-center font-nunito">
                    Sua lista de desejos está vazia.
                </p>
            )}
            <SeletorPagina
                pagina={pagina}
                setPagina={setPagina}
                totalPaginas={totalPaginas}
            />
        </div>
    )
}

function GridProdutosPC({ produtos }) {
    return (
        <div className="grid grid-cols-[repeat(4,16.5rem)] gap-y-20 justify-between w-full">
            {produtos.map((produto) => (
                <CardProduto key={produto.id} produto={produto} />
            ))}
        </div>
    )
}

