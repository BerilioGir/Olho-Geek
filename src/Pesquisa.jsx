import { useForm } from "react-hook-form"
import { useState, useEffect } from "react"
import { Header } from "./components/Header"
import { Footer } from "./components/Footer"
import { CardProduto } from "./components/CardProduto"
import { API_URL } from "./Api"

function Pesquisa() {
    const { register, handleSubmit } = useForm()
    const [produtos, setProdutos] = useState([])

    async function pesquisaProdutos(data) {
        try {
            const resposta = await fetch(`${API_URL}/produtos`)

            if (!resposta.ok) {
                throw new Error("Erro ao consultar os produtos")
            }

            const dados = await resposta.json()

            const pesquisa = data.pesquisa.toUpperCase()

            const dadosFiltrados = dados.filter(produto => (
                produto.nome.toUpperCase().includes(pesquisa) ||
                produto.categoria.toUpperCase().includes(pesquisa) ||
                produto.descricao.toUpperCase().includes(pesquisa)
            ))

            setProdutos(dadosFiltrados)

        } catch (erro) {
            console.log("Erro: ", erro.message)
        }
    }

    const listaProdutos = produtos.map(produto => (
        <CardProduto key={produto.id} produto={produto} />
    ))

    return (
        <>
            <Header />

            <main className="bg-fundo min-h-screen px-[5%] md:px-[12%] py-12">

                <h1 className="text-[2rem] font-nunito text-white font-bold mb-8">
                    Pesquisar Produtos
                </h1>

                <form
                    onSubmit={handleSubmit(pesquisaProdutos)}
                    className="flex flex-col md:flex-row gap-3 mb-12"
                >
                    <input
                        type="text"
                        placeholder="Digite o nome, categoria ou descrição..."
                        className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-4 focus:ring-violet-200"
                        required
                        {...register("pesquisa")}
                    />

                    <input
                        type="submit"
                        value="Pesquisar"
                        className="p-3 text-white font-bold cursor-pointer rounded-lg bg-violet-700 hover:bg-violet-800"
                    />
                </form>

                {produtos.length === 0 ? (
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