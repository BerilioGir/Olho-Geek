import { useState } from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Perfil } from './components/paginaPerfil'

function Perfil() {
  

  return (
    <>
      <Header />
      <main className='bg-fundo px-[5%] md:px-[12%]'>
        <Perfil />
      </main>
      <Footer />
    </>
  )
}

export default Perfil
