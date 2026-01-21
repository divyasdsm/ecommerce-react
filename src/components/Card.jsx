import React from 'react'

function Card({title,description,image}) {
    return (
        <>
            <div>
                <img src={image} alt={title}  />
                <div className="p-4 ">
                    <h2 className="text-xl font-semibold mb-2">{title}</h2>
                    <p className="text-gray-600 mb-4">{description}</p>
                    <button className='bg-blue-950 px-11 '>add to cart</button>
                </div>
            </div>
        </>
        
    )
}

export default Card