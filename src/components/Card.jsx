import React from 'react'

function Card({ title, description, image, price }) {
    return (
        <>
             <div>
                <img src={image} alt={`Product image of ${title}`} />
                <div className="p-4 ">
                    <h2 className="text-xl font-semibold mb-2">{title}</h2>
                    <p className="text-gray-600 mb-4">{description}</p>
                    <p>₹{price}</p>
                    <button
                        type="button"
                        className="bg-blue-950 px-11 py-2 text-white rounded-md
             hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-800"
                    >
                        Add to Cart
                    </button>

                </div>
            </div> 

        </>

    )
}

export default Card