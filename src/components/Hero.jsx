import React from 'react'
import { User } from 'lucide-react'

export default function Hero(){
  return (
    <section className="bg-white rounded-2xl p-8 shadow-md overflow-hidden relative">
      <div className="gold-frame">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-8">
        <div className="lg:w-1/2">
          
          <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-playfair font-extrabold leading-tight">
            Your confidence
            <span className="block">awaits  with <span className="gradient-text">Malika Accessories</span></span>
          </h1>
          <p className="mt-4 text-[var(--text-color)] max-w-xl"></p>

          <div className="mt-6 flex flex-wrap gap-4">
            <button
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-white transition-transform duration-200 hover:scale-105"
              style={{backgroundColor:'var(--primary)'}}
              onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Collection
            </button>
          </div>
        </div>

        <div className="lg:w-1/2 flex items-center justify-center">
          <div className="profile-ring soft-shadow">
            <img
              src="/malika-model.jpg"
              alt="Malika model"
              className="object-cover rounded-full"
              style={{ width: '420px', height: '420px' }}
              onError={(e)=>{e.currentTarget.src='https://malika-elmaich.github.io/-landing-page/images/profil.png'}}
            />
          </div>
        </div>
      </div>
      </div>
    </section>
  )
}
