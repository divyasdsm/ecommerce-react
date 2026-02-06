import React, { useState } from 'react'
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
import "react-responsive-carousel/lib/styles/carousel.min.css";
import best from '../assets/best.png'
import limited from '../assets/limited.png'
import newarrival from '../assets/newarrival.png'
import cat1 from '../assets/cat1.png'
import cat2 from '../assets/cat2.png'
import cat3 from '../assets/cat3.png'
import cat4 from '../assets/cat4.png'
import cat5 from '../assets/cat5.png'

function Home() {
  const [index, setIndex] = useState(0);
  const itemsPerView = 3;

  const maxIndex = Math.max(products.length - itemsPerView, 0);

  const next = () => {
    setIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  const prev = () => {
    setIndex((prev) => Math.max(prev - 1, 0));
  };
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

        {/*<div className="mt-4">
          <h3>Featured Collection</h3>
         
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-300"
              style={{
                transform: `translateX(-${index * (100 / itemsPerView)}%)`,
              }}
            >
              {products.map((product) => (
                <div key={product.id} className="w-1/3 px-3">
                  <Card
                    title={product.title}
                    description={product.description}
                    image={product.image}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className='mt-4 flex gap-4 justify-center'>
            <p>
              "It's an art. A craft. A science. At Fragranzia, we're in the business of creating memories that last forever through our fragrances
            </p>
          </div>
        </div>*/}

        <div className="mt-6 relative">
          <h3 className="mb-4">Featured Collection</h3>

          {/* Buttons */}
          <button
            onClick={prev}
          >
            ◀
          </button>

          <button
            onClick={next}
          >
            ▶
          </button>

          {/* Viewport */}
          <div className="overflow-hidden w-full">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${index * (100 / itemsPerView)}%)`,
              }}
            >
              {products.map((product) => (
                <div
                  key={product.id}
                  className="px-3 flex-shrink-0"
                  style={{ width: `${100 / itemsPerView}%` }}
                >
                  <Card
                    title={product.title}
                    description={product.description}
                    image={product.image}
                    price={product.price}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="text-center max-w-3xl mx-auto mt-6">
          <span className="block">It's an art. A craft. A science. At Fragranzia, we're in</span>
          <span className="block"> the business of creating memories that last forever</span>
          <span className="block"> through our fragrances.</span>
        </p>

        <div className='mt-6 w-1/3 px-3 flex gap-4'>
          <img src={newarrival} alt="Secured" height={350} />
          <img src={limited} alt="Slide 3" className="w-[calc(100%-52px)] h-auto" height={350} />
          <img src={best} alt="Secured" height={350} />
        </div>

        <div className='mt-4'>
       
        </div>


      </div>
    </div>
  )
}

export default Home