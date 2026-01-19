import React from 'react'

function Card() {
    return (
        <div>
            <div className="max-w-sm mx-auto bg-white rounded-xl shadow-md p-6 overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <img className="w-full h-48 object-cover" alt="Card Image"  />
                <div className="p-4">
                    <h2 className="text-xl font-semibold mb-2">Card Title</h2>
                    <p className="text-gray-600 mb-4">This is a simple description of the card. It can hold info about a product, person, or any content.</p>
                   
                </div>
            </div>
        </div>
    )
}

export default Card