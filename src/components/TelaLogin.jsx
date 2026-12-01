import { useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"

export function contaAtual() {
    return localStorage.getItem("conta")
}

export function TelaLogin() {
    return (
        <>
            <div className="block md:hidden">
                <TelaLoginMobile />
            </div>
            <div className="hidden md:block">
                <TelaLoginPC />
            </div>
        </>
    )
}

function TelaLoginPC() {
    const navigate = useNavigate()
    const { register, handleSubmit, reset, setFocus } = useForm()

    function logar (data) {
        const email = data.email
        const senha = data.senha

        if (email == "admin@olhogeek.com" && senha == "olhogeek") {
            localStorage.setItem("conta", "admin")
        } else {
            localStorage.setItem("conta", "cliente")
        }

        navigate("/")
    }    
    

    return (
        <div className="flex flex-col items-center gap-12 bg-azul-foot mx-20 my-20 py-12 px-68">
            <h1 className="text-[2rem] font-nunito text-white ">Entrar na sua Conta</h1>
            <form action="" className="w-full flex flex-col items-center gap-18"
            onSubmit={handleSubmit(logar)}>
                <input type="email" {...register("email")} id="" placeholder="E-mail: " className="h-14 text-white w-full border-2 px-3 py-1" />
                <input type="password" {...register("senha")} id="" placeholder="Senha: " className="h-14 text-white w-full border-2 px-3 py-1" />
                <input type="submit" value="Entrar" className="bg-white rounded-[0.3125rem] w-[40%] h-12 text-2xl " />
            </form>
        </div>
    )
}

function TelaLoginMobile() {
    const navigate = useNavigate()
    const { register, handleSubmit, reset, setFocus } = useForm()

    function logar (data) {
        const email = data.email
        const senha = data.senha

        if (email == "admin@olhogeek.com" && senha == "olhogeek") {
            localStorage.setItem("conta", "admin")
        } else {
            localStorage.setItem("conta", "cliente")
        }

        navigate("/")
    }    

    return (
        <>
            <div className="flex flex-col items-center gap-12 bg-azul-foot mx-[5%] my-12 py-12 px-8">
                <h1 className="text-xl font-nunito text-white ">Entrar na sua Conta</h1>
                <form action="" className="w-full flex flex-col items-center gap-18"
                onSubmit={handleSubmit(logar)}>
                    <input type="email" {...register("email")} id="" placeholder="E-mail: " className="h-10 text-white w-full border-2 px-3 py-1" />
                    <input type="password" {...register("senha")} id="" placeholder="Senha: " className="h-10 text-white w-full border-2 px-3 py-1" />
                    <input type="submit" value="Entrar" className="bg-white rounded-[0.3125rem] w-[40%] h-10 text-xl " />
                </form>
            </div>
        </>
    )
}