import React from 'react'
import { Link, useResolvedPath } from 'react-router-dom'
import { ShoppingCartIcon, ShoppingBagIcon } from 'lucide-react'

function Navbar() {
  const {pathname}= useResolvedPath();
    const isHomePage=pathname==='/'
  return (
    
     <div></div>
  )
}

export default Navbar
