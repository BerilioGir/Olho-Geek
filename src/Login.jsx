import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { TelaLogin } from './components/TelaLogin'

function Login() {
    return (
        <>
            <Header />
            <main className='bg-fundo px-[5%] md:px-[12%]'>
                <TelaLogin />
            </main>
            <Footer />
        </>
    )
}

export default Login