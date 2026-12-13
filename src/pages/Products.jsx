
import React from 'react'
import MainLayout from '../layouts/MainLayout'
import PageTitle from '../components/PageTitle'
import ServiceCard from '../components/ServiceCard'

const Products = () => {

  const products = [
    {
      id: 1,
      name: 'Croissant',
      description: 'Buttery and flaky French pastry.',
      price: 55 ,
      img: '/images/croissant.jpeg'
    },
    {
      id: 2,
      name: 'Chocolate Muffin',
      description: 'Soft muffin with rich chocolate.',
       price: 45 ,
      img: '/images/muffin.jpeg'
    },
    {
      id: 3,
      name: 'Sourdough',
      description: 'Traditional artisan sourdough bread.',
       price: 120 ,
      img: '/images/sourdough.jpeg'
    },
  ]

  return (
    <MainLayout>

      <PageTitle
        title="Our Products"
        description="Explore our products."
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

        {products.map((product) => (
          <ServiceCard
            key={product.id}
            name={product.name}
            description={product.description}
            price={product.price}
            img={product.img}
          />
        ))}

      </div>

    </MainLayout>
  )
}

export default Products
