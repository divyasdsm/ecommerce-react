import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
    return (
        <div>
            <header className='px-10 pt-5 pb-4' >
                <ul className="flex justify-center gap-8">
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li>
                        <Link to="/products">Products</Link>
                    </li>
                    <li>
                        <Link to="/about">Gifting</Link>
                    </li>
                    <li>
                        <Link to="/about">About</Link>
                    </li>
                </ul>
            </header>
            <div className="px-10 pt-5 pb-4 bg-blue-950 mx-auto">

            </div>
        </div>

    )
}

export default Header