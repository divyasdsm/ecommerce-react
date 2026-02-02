import React from 'react'
import Card from '../components/Card'
import Header from '../components/Header'
import products from '../Products.js'


function Products() {
  return (
    <>
      <div className="container mx-auto px-6">
        <div className="mt-6 px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card
              key={product.id}
              title={product.title}
              description={product.description}
              image={product.image}
              price={product.price}
            />
          ))}
        </div>
      </div>
    </>
  )
}

export default Products