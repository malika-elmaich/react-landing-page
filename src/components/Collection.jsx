import React, { useState } from 'react'
import { ShoppingCart } from 'lucide-react'

export default function Collection(){
  const products = [
    { id: 1, name: 'Elegant Necklace', price: 1299, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBwv2conpyHk-YrwivI_HfXMmeKRgPEwkmYQ&s' },
    { id: 2, name: 'Crystal Bracelet', price: 799, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQy6M7t-k7Zc7gbRj_zqgAeuvHTCmvvZp7giA&s' },
    { id: 3, name: 'Pearl Earrings', price: 899, img: 'https://img.joomcdn.net/a44f939f3d12a5b336d85387dab251119bb66aae_original.jpeg' },
    { id: 4, name: 'Gold Ring', price: 1499, img: 'https://i.pinimg.com/736x/2b/29/ee/2b29ee55e9afbea9abfd83f0baca27e7.jpg' },
    { id: 5, name: 'Golden Anklet', price: 599, img: 'https://cdn.salla.sa/bRjGpN/5df63923-5506-40fe-8837-e43102e1d4fd-1000x1000-tRI0idaHfIJDdR8nx98ZYkLPqWfYc5bfKvDvnZuj.jpg' },
    { id: 6, name: 'Diamond Pendant', price: 1999, img: 'https://cdn.salla.sa/jZyQNl/c48c7ee5-5dc7-4406-a23a-7ca5432a13d6-750x1000-LDKtJnlHU5QCy730LhPgO5mfFVmpWsBI3l15o7cR.jpg' }
  ]

  // track temporary added state for simple feedback
  const [addedIds, setAddedIds] = useState(new Set())

  function handleAddToCart(product){
    console.log(`Add to cart: ${product.name} - MAD ${product.price}`)
    setAddedIds(prev=> new Set(prev).add(product.id))
    // remove added state after 1700ms
    setTimeout(()=>{
      setAddedIds(prev=>{
        const next = new Set(prev)
        next.delete(product.id)
        return next
      })
    },1700)
  }

  return (
    <section id="collection" className="mt-10">
      <h2 className="text-3xl font-playfair mb-6">Our Collection</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map(p=> (
          <article key={p.id} className="relative bg-white rounded-3xl p-8 shadow-xl overflow-hidden img-zoom flex flex-col items-center text-center min-h-[520px]">
            <div className="price-tag">MAD {p.price}</div>

            <div className="flex justify-center">
              <div className="w-64 h-64 rounded-full overflow-hidden border-4" style={{borderColor:'rgba(212,175,55,0.95)'}}>
                <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="mt-6">
              <div className="text-sm text-gray-500">{p.category}</div>
              <h3 className="mt-2 text-xl font-semibold text-[var(--primary)]">{p.name}</h3>
              <p className="mt-2 text-sm text-gray-600 max-w-sm">Hand-finished piece with premium materials and artisanal detail.</p>
            </div>

            <button
              onClick={()=>handleAddToCart(p)}
              aria-label={`Add ${p.name} to cart`}
              className={`mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-full shadow-lg transition transform ${addedIds.has(p.id) ? 'scale-95 opacity-80' : 'hover:scale-[1.02]'}`}
              style={{backgroundColor:'var(--secondary)', color:'var(--primary)'}}
            >
              <ShoppingCart size={18} />
              {addedIds.has(p.id) ? 'Added' : 'Add to cart'}
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}
