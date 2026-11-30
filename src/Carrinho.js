import { useSyncExternalStore } from "react";

const CHAVE = "carrinho";
const ouvintes = new Set();

function ler() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE)) || [];
    } catch {
        return [];
    }
}

// cache em memória: o React precisa receber a MESMA referência enquanto nada mudar
let itensAtuais = ler();

function salvar(novosItens) {
    itensAtuais = novosItens;
    try {
        localStorage.setItem(CHAVE, JSON.stringify(novosItens));
    } catch {
        // sem permissão de storage: o carrinho continua funcionando só em memória
    }
    ouvintes.forEach((avisar) => avisar());
}

function assinar(avisar) {
    ouvintes.add(avisar);

    // mantém várias abas do navegador sincronizadas
    function aoMudarStorage(e) {
        if (e.key === CHAVE) {
            itensAtuais = ler();
            avisar();
        }
    }
    window.addEventListener("storage", aoMudarStorage);

    return () => {
        ouvintes.delete(avisar);
        window.removeEventListener("storage", aoMudarStorage);
    };
}

// Hook: devolve a lista de itens e re-renderiza quando o carrinho muda
export function useCarrinho() {
    return useSyncExternalStore(assinar, () => itensAtuais);
}

// Um item é identificado pelo produto + tamanho (mesma camiseta em M e G = 2 itens)
const gerarChave = (produtoId, tamanho) => `${produtoId}-${tamanho}`;

export function adicionarAoCarrinho(produto, tamanho, quantidade = 1) {
    const chave = gerarChave(produto.id, tamanho);
    const existente = itensAtuais.find((item) => item.chave === chave);

    if (existente) {
        salvar(
            itensAtuais.map((item) =>
                item.chave === chave
                    ? { ...item, quantidade: item.quantidade + quantidade }
                    : item
            )
        );
        return;
    }

    salvar([
        ...itensAtuais,
        {
            chave,
            produtoId: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            imagem: produto.imagem || "",
            tamanho,
            quantidade,
        },
    ]);
}

export function atualizarItem(chave, campos) {
    const item = itensAtuais.find((i) => i.chave === chave);
    if (!item) return;

    // trocar o tamanho muda a identidade do item
    if (campos.tamanho && campos.tamanho !== item.tamanho) {
        const novaChave = gerarChave(item.produtoId, campos.tamanho);
        const jaExiste = itensAtuais.find((i) => i.chave === novaChave);

        if (jaExiste) {
            // já tem esse produto nesse tamanho: soma as quantidades e junta
            salvar(
                itensAtuais
                    .filter((i) => i.chave !== chave)
                    .map((i) =>
                        i.chave === novaChave
                            ? { ...i, quantidade: i.quantidade + item.quantidade }
                            : i
                    )
            );
        } else {
            salvar(
                itensAtuais.map((i) =>
                    i.chave === chave ? { ...i, ...campos, chave: novaChave } : i
                )
            );
        }
        return;
    }

    salvar(itensAtuais.map((i) => (i.chave === chave ? { ...i, ...campos } : i)));
}

export function removerItem(chave) {
    salvar(itensAtuais.filter((item) => item.chave !== chave));
}

export function limparCarrinho() {
    salvar([]);
}