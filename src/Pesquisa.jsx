import { useForm } from "react-hook-form"
import { useState, useEffect } from "react"
import { Header } from "./components/Header"
import { Footer } from "./components/Footer"
import { CardProduto } from "./components/CardProduto"
import { API_URL } from "./Api"

function Pesquisa() {
    const { register, watch } = useForm({
        defaultValues: {
            pesquisa: ""
        }
    })
    const [produtos, setProdutos] = useState([])
    const pesquisa = watch("pesquisa").trim().toUpperCase()

    async function pesquisaProdutos() {
        try {
            const resposta = await fetch(`${API_URL}/produtos`)

            if (!resposta.ok) {
                throw new Error("Erro ao consultar os produtos")
            }

            const dados = await resposta.json()

            setProdutos(dados)

        } catch (erro) {
            console.log("Erro: ", erro.message)
        }
    }

    useEffect(() => {
        pesquisaProdutos()
    }, [])

    const produtosFiltrados = pesquisa === "" ? [] : produtos.filter(produto => (
        produto.nome.toUpperCase().includes(pesquisa) ||
        produto.categoria.toUpperCase().includes(pesquisa) ||
        produto.descricao.toUpperCase().includes(pesquisa) ||
        (produto.genero || "").toUpperCase().includes(pesquisa) ||
        (produto.referencia || "").toUpperCase().includes(pesquisa)
    ))

    const listaProdutos = produtosFiltrados.map(produto => (
        <CardProduto key={produto.id} produto={produto} />
    ))

    return (
        <>
            <Header />

            <main className="bg-fundo min-h-screen px-[5%] md:px-[12%] py-12">

                <h1 className="text-[2rem] font-nunito text-white font-bold mb-8">
                    Pesquisar Produtos
                </h1>

                <div className="flex flex-col md:flex-row gap-3 mb-12">
                    <input
                        type="text"
                        placeholder="Pesquisar produtos..."
                        className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-4 focus:ring-violet-200 text-white font-nunito"
                        {...register("pesquisa")}
                    />
                </div>

                {pesquisa === "" ? null : produtosFiltrados.length === 0 ? (
                    <p className="text-white font-nunito text-center">
                        Nenhum produto encontrado.
                    </p>
                ) : (
                    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-12 justify-items-center">
                        {listaProdutos}
                    </section>
                )}

            </main>

            <Footer />
        </>
    )
}

export default Pesquisa