'use client'
import { useState } from 'react'
import { Camera, ZoomIn, ZoomOut, SunMoon } from 'lucide-react'

export function Header() {
  const [fontSize, setFontSize] = useState(16)

  const handleZoom = (delta: number) => {
    const newSize = Math.min(Math.max(fontSize + delta, 12), 24)
    setFontSize(newSize)
    document.documentElement.style.fontSize = `${newSize}px`
  }

  const toggleContrast = () => document.body.classList.toggle('high-contrast')

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md dark:bg-slate-900/80">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Camera className="h-6 w-6 text-indigo-600" />
          <span className="font-bold">LensView</span>
        </div>

        <nav className="flex items-center gap-4" role="toolbar" aria-label="Acessibilidade">
          <div className="flex border rounded-lg bg-black-50 p-1">
            <button onClick={() => handleZoom(-2)} className="p-1 hover:bg-white rounded" aria-label="Diminuir fonte"><ZoomOut size={18}/></button>
            <button onClick={() => handleZoom(2)} className="p-1 hover:bg-white rounded" aria-label="Aumentar fonte"><ZoomIn size={18}/></button>
          </div>
          <button onClick={toggleContrast} className="p-2 rounded-full border hover:bg-slate-100 transition-colors" title="Alto Contraste">
            <SunMoon size={20} />
          </button>
        </nav>
      </div>
    </header>
  )
}