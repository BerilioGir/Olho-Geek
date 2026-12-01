import { useForm } from "react-hook-form"
import { Header } from "./components/Header"
import { Footer } from "./components/Footer"
import { API_URL } from "./Api"

function Inclusao() {
    const { register, handleSubmit, reset, watch, formState: { errors } } = useForm({
        defaultValues: {
            cores: [],
            tamanhos: []
        }
    })

    const categoria = watch("categoria")

    const possuiTamanho = categoria === "Camisetas" ||
        categoria === "Moletons" ||
        categoria === "Personalizados"

    const cores = [
        { nome: "Vermelho", classe: "bg-red-600" },
        { nome: "Amarelo", classe: "bg-yellow-400" },
        { nome: "Roxo", classe: "bg-purple-800" },
        { nome: "Marrom", classe: "bg-amber-900" },
        { nome: "Branco", classe: "bg-white" },
        { nome: "Preto", classe: "bg-black" },
        { nome: "Cinza", classe: "bg-gray-500" },
        { nome: "Azul", classe: "bg-blue-600" },
        { nome: "Verde", classe: "bg-green-600" }
    ]

    const tamanhos = ["P", "M", "G", "GG", "XGG"]

    async function cadastraProduto(data) {
        try {
            const resposta = await fetch(`${API_URL}/produtos`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    nome: data.nome,
                    preco: Number(data.preco),
                    categoria: data.categoria,
                    destaque: false,
                    cores: data.cores,
                    tamanhos: possuiTamanho ? data.tamanhos : [],
                    genero: data.genero,
                    descricao: data.descricao,
                    imagem: data.imagem,
                    referencia: data.referencia,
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
                        <label className={rotulo}>Cores disponíveis:</label>

                        <div className="grid grid-cols-3 gap-3 text-white font-nunito">
                            {cores.map(cor => (
                                <label key={cor.nome} className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        value={cor.nome}
                                        {...register("cores")}
                                        className="accent-lilas"
                                    />
                                    <span className={`${cor.classe} rounded-full border border-black w-6 h-6`}></span>
                                    {cor.nome}
                                </label>
                            ))}
                        </div>
                    </div>

                    {possuiTamanho && (
                        <div>
                            <label className={rotulo}>Tamanhos disponíveis:</label>

                            <div className="flex flex-wrap gap-4 text-white font-nunito">
                                {tamanhos.map(tamanho => (
                                    <label key={tamanho} className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            value={tamanho}
                                            {...register("tamanhos", {
                                                validate: valor => !possuiTamanho ||
                                                    valor.length > 0 ||
                                                    "Selecione pelo menos um tamanho."
                                            })}
                                            className="accent-lilas"
                                        />
                                        {tamanho}
                                    </label>
                                ))}
                            </div>

                            {errors.tamanhos && (
                                <p className="text-red-400 text-sm mt-2">
                                    {errors.tamanhos.message}
                                </p>
                            )}
                        </div>
                    )}

                    <div>
                        <label htmlFor="genero" className={rotulo}>Gênero:</label>

                        <select id="genero" required className={campo} {...register("genero")}>
                            <option value="" className="text-black">Selecione...</option>
                            <option value="Música" className="text-black">Música</option>
                            <option value="Séries" className="text-black">Séries</option>
                            <option value="Filmes" className="text-black">Filmes</option>
                            <option value="Animes" className="text-black">Animes</option>
                            <option value="Livros" className="text-black">Livros</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="referencia" className={rotulo}>
                            Obra ou Artista:
                        </label>

                        <input
                            type="text"
                            id="referencia"
                            required
                            className={campo}
                            {...register("referencia")}
                        />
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