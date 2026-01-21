import React from 'react'
import wallpaper from '../assets/wallpaper.png'
import slide from '../assets/slide.png'
import Card from '../components/Card';
import delivery from '../assets/delivery.png'
import secured from '../assets/secured.png'
import slide1 from '../assets/slide1.png'
import slide2 from '../assets/slide2.png'
import slide3 from '../assets/slide3.png'
import support from '../assets/support.png'
import '../styles/home.css';
import products from '../Products.js'


function Home() {
  return (
    <div className='w-full '>
      <div className="container mt-4 mx-auto px-6 lg:px-12">
        <div>
          <img src={wallpaper} alt="Home Wallpaper" className="w-full h-auto" />
        </div>
        <div className='mt-4 '>
          <img src={slide} alt="Home Wallpaper" className="w-full h-auto" />
        </div>

        <div className="mt-4 flex gap-4 justify-center">
          <div className="custom-slide flex items-center w-1/3 gap-2">
            <img src={delivery} alt="Delivery" width={50} height={40} />
            <img src={slide1} alt="Slide 1" className="w-[calc(100%-52px)] h-auto" />
          </div>

          <div className="custom-slide flex items-center w-1/3 gap-2">
            <img src={secured} alt="Support" width={50} height={40} />
            <img src={slide2} alt="Slide 2" className="w-[calc(100%-52px)] h-auto" />
          </div>

          <div className="custom-slide flex items-center w-1/3 gap-2">
            <img src={support} alt="Secured" width={50} height={40} />
            <img src={slide3} alt="Slide 3" className="w-[calc(100%-52px)] h-auto" />
          </div>
        </div>

        <div className="mt-4">
          <h3>Featured Collection</h3>
          <div className="mt-6 px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <Card
                key={product.id}
                title={product.title}
                description={product.description}
                image={product.image}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home