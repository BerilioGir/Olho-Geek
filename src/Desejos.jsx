import { useState } from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { LDesejos } from './components/LDesejos'

function Desejos() {
  const [produtos, setProdutos] = useState([])

  return (
    <>
      <Header />
      <main className='bg-fundo px-[5%] md:px-[12%]'>
        <LDesejos />
      </main>
      <Footer />
    </>
  )
}

export default Desejos
