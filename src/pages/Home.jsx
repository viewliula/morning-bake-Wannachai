
import { NavLink } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'

function Home() {
  return (
    <MainLayout>

    
      <section className="mt-8">
        <h2 className="text-3xl font-bold text-center">
          Welcome to Morning Bake
        </h2>
      </section>
      <img src="/images/home.jpeg"alt="home" className='rounded-lg mt-8' />

       <section className="mt-8">
        <h5 className="text-3xl font-bold text-center">
          Freshly baked bread and pastries, made with love every morning.
        </h5>
      </section>
      <NavLink to ="/products">

      <span className="mt-6 block w-fit mx-auto rounded-lg bg-teal-700 px-3 py-1.5 text-sm text-white hover:bg-red-800 text-center">
    view Products
      </span>
</NavLink>

    </MainLayout>
  )
}

export default Home
