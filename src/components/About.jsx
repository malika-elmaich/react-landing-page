import React, { useRef, useEffect, useState } from 'react'

const BODY = "Malika is a curated accessories label blending contemporary form with traditional craftsmanship. Each piece is designed and finished by hand, with attention to sustainable sourcing and lasting materials."

export default function About(){
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(()=>{
    if(!ref.current) return
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){ setInView(true); obs.disconnect(); }
      })
    },{ threshold:0.25 })
    obs.observe(ref.current)
    return ()=>obs.disconnect()
  },[])

  // split into words and add staggered delays
  const words = BODY.split(' ')

  return (
    <section id="about" className={`about-section mt-12 ${inView? 'in-view':''}`} ref={ref}>
      <div className="about-inner md:flex items-center gap-8">
        <div className="about-text-area relative md:w-1/2">
          <h3 className="text-3xl font-playfair title-gradient" style={{color:'var(--secondary)'}}>About Malika Accessories</h3>

          <p className="mt-6 text-lg about-text text-[var(--text-color)]">
            {words.map((w,i)=> (
              <span
                key={i}
                className="about-word"
                style={{ animationDelay: `${i * 90}ms`, marginRight: '6px', display:'inline-block' }}
              >{w}</span>
            ))}
          </p>
        </div>

        <div className="md:w-1/2 mt-8 md:mt-0 flex justify-center">
          <div className="about-image-wrap">
            <img src="/malika-studio.jpg" alt="Malika studio" className="about-image" onError={(e)=>{e.currentTarget.src='https://ideogram.ai/assets/image/lossless/response/PIHL6fUFQpWoBzH3XwOavw'}} />
          </div>
        </div>
      </div>

      {/* decorative elements */}
      <div className="about-border" aria-hidden />
      <div className="about-shimmer" aria-hidden />
      <div className="about-particles" aria-hidden>
        <span className="about-particle" style={{left:'5%', top:'15%', width:22, height:22, animationDelay:'0ms', animationDuration:'2600ms'}} />
        <span className="about-particle" style={{left:'12%', top:'40%', width:18, height:18, animationDelay:'200ms', animationDuration:'2200ms'}} />
        <span className="about-particle" style={{left:'22%', top:'65%', width:26, height:26, animationDelay:'400ms', animationDuration:'3000ms'}} />
        <span className="about-particle" style={{left:'35%', top:'25%', width:20, height:20, animationDelay:'150ms', animationDuration:'2400ms'}} />
        <span className="about-particle" style={{left:'50%', top:'10%', width:28, height:28, animationDelay:'500ms', animationDuration:'2800ms'}} />
        <span className="about-particle" style={{left:'62%', top:'45%', width:16, height:16, animationDelay:'350ms', animationDuration:'2000ms'}} />
        <span className="about-particle" style={{left:'72%', top:'70%', width:24, height:24, animationDelay:'600ms', animationDuration:'2600ms'}} />
        <span className="about-particle" style={{left:'82%', top:'30%', width:20, height:20, animationDelay:'300ms', animationDuration:'2300ms'}} />
        <span className="about-particle" style={{left:'90%', top:'55%', width:30, height:30, animationDelay:'700ms', animationDuration:'3200ms'}} />
      </div>
    </section>
  )
}
