import React from 'react'
import { Menu, User, ShoppingBag } from 'lucide-react'

export default function Nav(){
  return (
    <header className="w-full fixed top-4 left-0 z-40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="nav-blur rounded-full px-6 py-3 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-4">
            <div className="text-3xl font-playfair text-[var(--primary)]">Malika Accessories</div>
          </div>

          <nav className="hidden md:flex items-center gap-4 text-lg">
            <a className="nav-link" href="#collection">Collection</a>
            <a className="nav-link" href="#about">About</a>
            <a className="nav-link" href="#contact">Contact</a>
           
             <div className="mt-6 flex flex-wrap gap-4">
            <button
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-white transition-transform duration-200 hover:scale-105"
              style={{backgroundColor:'var(--primary)'}}
              onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <ShoppingBag size={16} /> Login
            </button>
          </div>
          </nav>

          <div className="md:hidden">
            <button className="p-2 rounded-md">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
