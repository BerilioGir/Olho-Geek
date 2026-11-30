import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Carrinho as CarrinhoCompras } from "./components/Carrinho";

export default function Carrinho() {
  return (
    <>
      <Header />
      <main className="bg-fundo px-[5%] md:px-[12%]">
        <CarrinhoCompras />
      </main>
      <Footer />
    </>
  );
}