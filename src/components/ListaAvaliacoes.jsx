import { useEffect, useState } from "react";
import { API_URL } from "../api";

export function ListaAvaliacoes({ produtoId, recarregar }) {
    const [avaliacoes, setAvaliacoes] = useState([]);

    useEffect(() => {
        fetch(`${API_URL}/comments?produtoId=${produtoId}`)
            .then((r) => r.json())
            .then(setAvaliacoes)
            .catch(() => setAvaliacoes([]));
    }, [produtoId, recarregar]);

    return (
        <div className="flex flex-col gap-4">
            <h2 className="font-nunito font-bold text-xl md:text-4xl text-white">Avaliações</h2>

            {avaliacoes.length === 0 && (
                <p className="font-nunito text-white">Este produto ainda não tem avaliações.</p>
            )}

            {avaliacoes.map((a) => (
                <div key={a.id} className="border-2 border-lilas rounded-[0.5625rem] p-4 font-nunito text-white">
                    <p className="font-bold">{a.nome} <span className="text-lilas">{"★".repeat(a.nota)}</span></p>
                    <p>{a.comentario}</p>
                </div>
            ))}
        </div>
    );
}