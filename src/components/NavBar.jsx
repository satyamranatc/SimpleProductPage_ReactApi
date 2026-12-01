import React from 'react'

import { Link } from 'react-router-dom'
import { HomeIcon,LaptopIcon } from 'lucide-react'

export default function NavBar() {
  return (
    <nav>
        <h2>ProductHunt</h2>
        <ul>
            <li className='cursor-pointer flex gap-2 font-bold hover:text-indigo-500' ><Link to = {"/"} > <HomeIcon/> <span>Home</span></Link></li>
            <li className='cursor-pointer flex gap-2 font-bold hover:text-indigo-500' ><Link to = {"/products"} > <LaptopIcon/><span>Products</span></Link></li>
        </ul>
    </nav>
  )
}
