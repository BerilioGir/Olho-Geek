import { useEffect, useState } from "react";
import { API_URL } from "../Api";

export function ComentarioProduto({ produto }) {
    const [aberto, setAberto] = useState(false);
    const [nome, setNome] = useState("");
    const [nota, setNota] = useState(5);
    const [comentario, setComentario] = useState("");
    const [enviando, setEnviando] = useState(false);
    const [mensagem, setMensagem] = useState("");

    const [comentarios, setComentarios] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erroLista, setErroLista] = useState(false);

    async function carregarComentarios() {
        try {
            const resposta = await fetch(`${API_URL}/comments?produtoId=${produto.id}`);
            if (!resposta.ok) throw new Error();
            const dados = await resposta.json();
            setComentarios(dados);
            setErroLista(false);
        } catch {
            setErroLista(true);
        } finally {
            setCarregando(false);
        }
    }

    useEffect(() => {
        carregarComentarios();
    }, [produto.id]);

    function fechar() {
        setAberto(false);
        setMensagem("");
    }

    async function enviar(e) {
        e.preventDefault();
        if (!comentario.trim()) return;

        setEnviando(true);
        setMensagem("");

        try {
            const resposta = await fetch(`${API_URL}/comments`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    produtoId: produto.id,
                    nome: nome.trim() || "Anônimo",
                    nota: Number(nota),
                    comentario: comentario.trim(),
                }),
            });

            if (!resposta.ok) throw new Error();

            setNome("");
            setNota(5);
            setComentario("");
            setMensagem("Avaliação enviada com sucesso!");
            await carregarComentarios(); 
        } catch {
            setMensagem("Erro ao enviar. A API está rodando?");
        } finally {
            setEnviando(false);
        }
    }

    return (
        <>
            <section className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                    <h2 className="font-nunito font-bold text-xl md:text-4xl text-white">Avaliações</h2>
                    <button
                        onClick={() => setAberto(true)}
                        className="font-nunito text-white border-2 border-lilas rounded-[0.5625rem] px-4 py-1 text-base cursor-pointer"
                    >
                        Avaliar
                    </button>
                </div>

                {carregando && <p className="font-nunito text-white">Carregando avaliações...</p>}

                {erroLista && (
                    <p className="font-nunito text-white">
                        Não foi possível carregar as avaliações. A API está rodando?
                    </p>
                )}

                {!carregando && !erroLista && comentarios.length === 0 && (
                    <p className="font-nunito text-white">Ainda não há avaliações para este produto.</p>
                )}

                <ul className="flex flex-col gap-3">
                    {comentarios.map((c) => (
                        <li
                            key={c.id}
                            className="border-2 border-lilas rounded-[0.5625rem] p-4 font-nunito text-white flex flex-col gap-1"
                        >
                            <div className="flex items-center justify-between">
                                <strong>{c.nome}</strong>
                                <span>{"★".repeat(c.nota)}{"☆".repeat(5 - c.nota)}</span>
                            </div>
                            <p>{c.comentario}</p>
                        </li>
                    ))}
                </ul>
            </section>

            {aberto && (
                <div
                    className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4"
                    onClick={fechar}
                >
                    <form
                        onSubmit={enviar}
                        onClick={(e) => e.stopPropagation()}
                        className="bg-fundo border-2 border-lilas rounded-[0.5625rem] p-6 w-full max-w-md flex flex-col gap-4 font-nunito text-white"
                    >
                        <h2 className="text-2xl font-bold">Avaliar: {produto.nome}</h2>

                        <input
                            type="text"
                            placeholder="Seu nome"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            className="border-2 border-lilas rounded-[0.5625rem] px-3 py-2 bg-transparent"
                        />

                        <select
                            value={nota}
                            onChange={(e) => setNota(e.target.value)}
                            className="border-2 border-lilas rounded-[0.5625rem] px-3 py-2 bg-fundo"
                        >
                            {[5, 4, 3, 2, 1].map((n) => (
                                <option key={n} value={n}>{n} ★</option>
                            ))}
                        </select>

                        <textarea
                            placeholder="Escreva seu comentário"
                            value={comentario}
                            onChange={(e) => setComentario(e.target.value)}
                            required
                            rows={4}
                            className="border-2 border-lilas rounded-[0.5625rem] px-3 py-2 bg-transparent"
                        />

                        {mensagem && <p className="text-sm">{mensagem}</p>}

                        <div className="flex gap-3 justify-end">
                            <button
                                type="button"
                                onClick={fechar}
                                className="border-2 border-white rounded-[0.5625rem] px-4 py-1 cursor-pointer"
                            >
                                Fechar
                            </button>
                            <button
                                type="submit"
                                disabled={enviando}
                                className="bg-lilas rounded-[0.5625rem] px-4 py-1 font-bold cursor-pointer disabled:opacity-50"
                            >
                                {enviando ? "Enviando..." : "Enviar"}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </>
    );
}