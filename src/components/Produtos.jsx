import { useEffect, useState } from "react";
import { CardProduto } from "./CardProduto";
import { API_URL } from "../Api";

export function Produtos({ categoria }) {
    const [produtos, setProdutos] = useState([]);
    const [erro, setErro] = useState(false);

    useEffect(() => {
        fetch(`${API_URL}/produtos`)
            .then((resposta) => resposta.json())
            .then((dados) => setProdutos(dados))
            .catch(() => setErro(true));
    }, []);

    useEffect(() => {
        function atualizar(evento) {
            const produtoAtualizado = evento.detail

            setProdutos(atuais => atuais.map(produto =>
                produto.id === produtoAtualizado.id
                    ? produtoAtualizado
                    : produto
            ))
        }

        window.addEventListener("destaquesAlterados", atualizar)

        return () => {
            window.removeEventListener("destaquesAlterados", atualizar)
        }
    }, [])

    const produtosFiltrados = categoria
        ? produtos.filter(produto => produto.categoria === categoria)
        : produtos

    return (
        <div>
            {erro && (
                <p className="text-center text-white font-nunito py-6">
                    Não foi possível carregar os produtos. A API está rodando? (npm run api)
                </p>
            )}

            <div className="block md:hidden">
                <ProdutosMobile produtos={produtosFiltrados} categoria={categoria} />
            </div>

            <div className="hidden md:block">
                <ProdutosPC produtos={produtosFiltrados} categoria={categoria} />
            </div>
        </div>
    )
}

function ProdutosMobile({ produtos, categoria }) {
    const [pagina, setPagina] = useState(1)
    const [genero, setGenero] = useState("")
    const produtosPorPagina = 6

    const produtosFiltrados = genero
        ? produtos.filter(produto => produto.genero === genero)
        : produtos

    const totalPaginas = Math.ceil(produtosFiltrados.length / produtosPorPagina)

    const inicio = (pagina - 1) * produtosPorPagina
    const fim = inicio + produtosPorPagina

    const produtosPagina = produtosFiltrados.slice(inicio, fim)

    return (
        <div className="flex flex-col gap-10 items-center py-12">
            <h1 className="text-[2rem] font-nunito text-white font-bold">{categoria || "Todos os Produtos"}</h1>
            <select
                value={genero}
                onChange={(e) => {
                    setGenero(e.target.value)
                    setPagina(1)
                }}
                className="font-nunito text-lg text-white border-2 rounded-[0.5625rem] border-lilas px-3 py-1 w-66"
            >
                <option value="" className="bg-fundo">Todos os gêneros</option>
                <option value="Música" className="bg-fundo">Música</option>
                <option value="Séries" className="bg-fundo">Séries</option>
                <option value="Filmes" className="bg-fundo">Filmes</option>
                <option value="Animes" className="bg-fundo">Animes</option>
                <option value="Livros" className="bg-fundo">Livros</option>
            </select>

            {produtosFiltrados.length > 0 ? (
                <GridProdutosMobile produtos={produtosPagina} />
            ) : (
                <p className="text-white text-center font-nunito">
                    Nenhum produto encontrado.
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

export function SeletorPagina({ pagina, setPagina, totalPaginas }) {
    if (totalPaginas === 0) {
        return null
    }

    const paginas = [1]

    const inicio = Math.max(2, Math.min(pagina - 2, totalPaginas - 4))

    for (let i = inicio; i <= totalPaginas && paginas.length < 6; i++) {
        paginas.push(i)
    }

    return (
        <div className="flex flex-wrap justify-center gap-2 w-full mx-auto my-8 md:my-10">
            {paginas.map(numero => (
                <BotaoPagina
                    key={numero}
                    numero={numero}
                    pagina={pagina}
                    setPagina={setPagina}
                />
            ))}
        </div>
    )
}

function ProdutosPC({ produtos, categoria }) {
    const [pagina, setPagina] = useState(1)
    const [genero, setGenero] = useState("")
    const produtosPorPagina = 16

    const produtosFiltrados = genero
        ? produtos.filter(produto => produto.genero === genero)
        : produtos

    const totalPaginas = Math.ceil(produtosFiltrados.length / produtosPorPagina)

    const inicio = (pagina - 1) * produtosPorPagina
    const fim = inicio + produtosPorPagina

    const produtosPagina = produtosFiltrados.slice(inicio, fim)

    return (
        <div className="py-20 flex flex-col gap-9">
            <div className="flex items-center justify-between">
                <h1 className="text-[2rem] font-nunito text-white font-bold">{categoria || "Todos os Produtos"}</h1>
                <select
                    value={genero}
                    onChange={(e) => {
                        setGenero(e.target.value)
                        setPagina(1)
                    }}
                    className="font-nunito text-2xl text-white border-2 rounded-[0.5625rem] border-lilas px-2 cursor-pointer"
                >
                    <option value="" className="bg-fundo">Todos os gêneros</option>
                    <option value="Música" className="bg-fundo">Música</option>
                    <option value="Séries" className="bg-fundo">Séries</option>
                    <option value="Filmes" className="bg-fundo">Filmes</option>
                    <option value="Animes" className="bg-fundo">Animes</option>
                    <option value="Livros" className="bg-fundo">Livros</option>
                </select>
            </div>

            {produtosFiltrados.length > 0 ? (
                <GridProdutosPC produtos={produtosPagina} />
            ) : (
                <p className="text-white text-center font-nunito text-xl">
                    Nenhum produto encontrado.
                </p>
            )}
            < SeletorPagina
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

function BotaoPagina({ numero, pagina, setPagina }) {
    return (
        <button
            onClick={() => setPagina(numero)}
            className={`w-10 h-10 border-2 border-white rounded-[0.3125rem] font-nunito font-black text-xl cursor-pointer
                ${pagina === numero ? "bg-lilas text-black" : "text-white"}`}
        >
            {numero}
        </button>
    )
}