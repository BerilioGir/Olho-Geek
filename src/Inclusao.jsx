import { useForm } from "react-hook-form"
import { Header } from "./components/Header"
import { Footer } from "./components/Footer"
import { API_URL } from "./Api"

function Inclusao() {
    const { register, handleSubmit, reset } = useForm()

    async function cadastraProduto(data) {
        try {
            const resposta = await fetch(`${API_URL}/produtos`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    nome: data.nome,
                    preco: Number(data.preco),
                    categoria: data.categoria,
                    descricao: data.descricao,
                    imagem: data.imagem,
                }),
            })
            if (!resposta.ok) throw new Error("Erro ao incluir o produto")
            const novoProduto = await resposta.json()
            alert(`Ok! Produto cadastrado com o código: ${novoProduto.id}`)
            reset()
        } catch (erro) {
            alert("Não foi possível cadastrar. A API está rodando? (npm run api)")
            console.log(`Erro: ${erro.message}`)
        }
    }

    const campo = "w-full bg-transparent border-2 border-lilas rounded-[0.5625rem] px-3 py-2 text-white font-nunito"
    const rotulo = "block text-white font-nunito font-bold mb-1"

    return (
        <>
            <Header />
            <main className="bg-fundo px-[5%] md:px-[12%]">
                <form onSubmit={handleSubmit(cadastraProduto)} className="flex flex-col gap-5 py-12 max-w-xl">
                    <h1 className="text-[2rem] font-nunito text-white font-bold">Cadastrar produto</h1>

                    <div>
                        <label htmlFor="nome" className={rotulo}>Nome:</label>
                        <input type="text" id="nome" required className={campo} {...register("nome")} />
                    </div>

                    <div>
                        <label htmlFor="preco" className={rotulo}>Preço (R$):</label>
                        <input type="number" id="preco" step="0.01" min="0.01" required className={campo} {...register("preco")} />
                    </div>

                    <div>
                        <label htmlFor="categoria" className={rotulo}>Categoria:</label>
                        <select id="categoria" required className={campo} {...register("categoria")}>
                            <option value="" className="text-black">Selecione...</option>
                            <option value="Camisetas" className="text-black">Camisetas</option>
                            <option value="Moletons" className="text-black">Moletons</option>
                            <option value="Acessórios" className="text-black">Acessórios</option>
                            <option value="Posters" className="text-black">Posters</option>
                            <option value="Personalizados" className="text-black">Personalizados</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="descricao" className={rotulo}>Descrição:</label>
                        <textarea id="descricao" rows={3} required className={campo} {...register("descricao")}></textarea>
                    </div>

                    <div>
                        <label htmlFor="imagem" className={rotulo}>Endereço da imagem (opcional):</label>
                        <input type="text" id="imagem" className={campo} {...register("imagem")} />
                    </div>

                    <div className="flex gap-3">
                        <input type="submit" value="Cadastrar"
                            className="rounded-lg bg-green-600 px-4 py-3 transition hover:bg-green-800 cursor-pointer font-bold text-white font-nunito" />
                        <input type="reset" value="Limpar"
                            className="rounded-lg bg-red-500 px-4 py-3 transition hover:bg-red-600 cursor-pointer font-bold text-white font-nunito" />
                    </div>
                </form>
            </main>
            <Footer />
        </>
    )
}

export default Inclusao