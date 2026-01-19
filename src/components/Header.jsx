import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
    return (
        <div >
            <ul className="flex justify-center space-x-6">

                <Link to="/" ><li>Home</li></Link>
                <Link to="/products" ><li>Products</li></Link>
                <Link to="/about" ><li>About</li></Link>
            </ul>
        </div>
    )
}

export default Header