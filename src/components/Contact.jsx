import React from 'react'
import { Mail, Phone } from 'lucide-react'

export default function Contact(){
  return (
    <section id="contact" className="mt-12 bg-white rounded-2xl p-8 shadow-sm">
      <h3 className="text-2xl font-playfair">Contact</h3>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
        <form className="space-y-3">
          <input className="w-full p-3 border rounded-md" placeholder="Name" />
          <input className="w-full p-3 border rounded-md" placeholder="Email" />
          <textarea className="w-full p-3 border rounded-md" rows={4} placeholder="Message" />
          <button className="px-4 py-2 bg-[var(--primary)] text-white rounded-md">Send Message</button>
        </form>

        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Mail />
            <div>
              <div className="text-sm font-semibold">Email</div>
              <div className="text-sm text-gray-600"> malikaelmaich@gmail.com</div>
            </div>
            
          </div>

          <div className="flex items-center gap-3">
            <Phone />
            <div>
              <div className="text-sm font-semibold">Phone</div>
              <div className="text-sm text-gray-600"> +212 702-003769</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
