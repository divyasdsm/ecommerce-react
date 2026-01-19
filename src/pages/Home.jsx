import React from 'react'
import wallpaper from '../assets/wallpaper.jpg'
import Card from '../components/Card';


function Home() {
  return (
    <div>
      <div>
        <img src={wallpaper} alt="Home Wallpaper" className="w-full h-auto" />
      </div>
      <div className="flex justify-center gap-6">

        <Card
          title="Card 1"
          description="This is the first card on Home page."
        />
        <Card
          title="Card 1"
          description="This is the first card on Home page."
        />
        <Card
          title="Card 1"
          description="This is the first card on Home page."
        />
      </div>

    </div>
  )
}

export default Home