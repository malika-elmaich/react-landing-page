import React from 'react'
import { Instagram, Linkedin } from 'lucide-react'

export default function Footer(){
  return (
    <footer className="mt-12">
      <div className="w-full bg-[var(--secondary)] text-[var(--primary)] py-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {/* Left */}
          <div className="text-center md:text-left">
            <div className="text-lg font-playfair">Malika Accessories</div>
            <div className="mt-2 text-sm">Bringing elegance to your everyday style</div>
          </div>

          {/* Center - social */}
          <div className="flex flex-col items-center">
            <div className="text-sm font-semibold">Follow Us</div>
            <div className="mt-3 flex items-center gap-3">
              {/* WhatsApp - inline SVG with brand green */}
              <a href="https://wa.me/212702003769" target="_blank" rel="noopener" aria-label="WhatsApp" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                  <path d="M20.52 3.48A11.9 11.9 0 0012 .5C6.21.5 1.5 5.21 1.5 11c0 1.94.5 3.83 1.46 5.5L.5 23.5l7.32-2.29A11.86 11.86 0 0012 22.5c5.79 0 10.5-4.71 10.5-10.5 0-1.86-.5-3.61-1.98-5.02z" fill="#25D366"/>
                  <path d="M17.2 14.1c-.3-.15-1.72-.85-1.98-.95-.26-.1-.45-.15-.64.15-.18.3-.7.95-.85 1.15-.16.2-.31.22-.6.07-.3-.15-1.27-.47-2.42-1.48-.9-.8-1.5-1.8-1.67-2.1-.17-.3-.02-.46.13-.6.13-.12.3-.31.45-.47.15-.16.2-.27.3-.45.1-.18.05-.34-.02-.49-.07-.15-.64-1.54-.88-2.11-.23-.55-.47-.48-.64-.49l-.55-.01c-.18 0-.47.07-.72.35-.26.29-1 1-1 2.45 0 1.44 1.03 2.84 1.17 3.04.15.2 2.02 3.08 4.9 4.32 2.1.9 2.8.99 3.8.83.98-.16 1.72-.8 1.96-1.57.23-.76.23-1.41.16-1.57-.08-.15-.28-.24-.58-.39z" fill="#ffffff"/>
                </svg>
              </a>

              {/* Instagram - brand gradient-ish using original color */}
              <a href="https://www.instagram.com/malika_elmaich?igsh=MWMyYWRkMXprOHBncw==" target="_blank" rel="noopener" aria-label="Instagram" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white">
                <Instagram color="#E1306C" size={18} />
              </a>

              {/* LinkedIn */}
              <a href="http://www.linkedin.com/in/malika-elmaich" target="_blank" rel="noopener" aria-label="LinkedIn" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white">
                <Linkedin color="#0A66C2" size={18} />
              </a>
            </div>
          </div>

          {/* Right - contact */}
          <div className="text-center md:text-right">
            <div className="text-sm font-semibold">Contact Info</div>
            <div className="mt-2 text-sm">Email: <a href="mailto:malikaelmaich@gmail.com" className="underline">malikaelmaich@gmail.com</a></div>
            <div className="mt-1 text-sm">Phone: <a href="tel:+212702003769" className="underline">+212 702-003769</a></div>
          </div>
        </div>
      </div>

      {/* Bottom copyright bar */}
      <div className="w-full bg-[rgba(44,44,44,0.95)] text-white py-3">
        <div className="max-w-7xl mx-auto px-6 text-center text-sm">© 2025 Malika Accessories. All rights reserved</div>
      </div>
    </footer>
  )
}
