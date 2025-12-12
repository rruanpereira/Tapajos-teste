'use client'

import React, { useEffect, useState, useCallback } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, User } from 'lucide-react'

export function Carousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })
  const [photos, setPhotos] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi])

  useEffect(() => {
    async function fetchPhotos() {
      try {
        const res = await fetch(
          `https://api.unsplash.com/photos?client_id=${process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY}&per_page=6`
        )
        const data = await res.json()
        
        // Verifica se o que voltou é realmente uma lista (Array)
        if (Array.isArray(data)) {
          setPhotos(data)
        } else {
          console.error("A API retornou um erro:", data)
        }
      } catch (error) {
        console.error("Erro na requisição:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchPhotos()
  }, [])

  // 1. Tratamento de Loading: Evita que o código quebre tentando ler fotos vazias
  if (loading) {
    return (
      <div className="h-[400px] flex items-center justify-center text-indigo-600 font-medium">
        Carregando galeria...
      </div>
    )
  }

  // 2. Tratamento caso a API falhe ou a chave esteja errada
  if (photos.length === 0) {
    return (
      <div className="h-[400px] flex items-center justify-center text-red-500 border-2 border-dashed border-red-200 rounded-xl">
        Nenhuma imagem encontrada. Verifique sua chave da API.
      </div>
    )
  }

  return (
    <section className="relative max-w-5xl mx-auto px-4 py-8">
      <div className="overflow-hidden rounded-2xl shadow-2xl" ref={emblaRef}>
        <div className="flex">
          {photos.map((photo) => (
            <div className="flex-[0_0_100%] min-w-0 relative h-[500px]" key={photo?.id}>
              {/* O ? garante que se a URL não existir, o app não trave */}
              <Image
                src={photo?.urls?.regular || ''}
                alt={photo?.alt_description || "Foto"}
                fill
                className="object-cover"
                unoptimized // Use isso temporariamente se o erro de hostname persistir
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent flex flex-col justify-end p-8 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <User size={18} className="text-indigo-400" />
                  <span className="font-bold">{photo?.user?.name || "Autor desconhecido"}</span>
                </div>
                <p className="text-sm opacity-80 italic">{photo?.description || photo?.alt_description || "Sem descrição."}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center gap-4 mt-6">
        <button onClick={scrollPrev} className="p-3 bg-white border rounded-full shadow-sm hover:bg-slate-50 transition-all text-indigo-600">
          <ChevronLeft size={24} />
        </button>
        <button onClick={scrollNext} className="p-3 bg-white border rounded-full shadow-sm hover:bg-slate-50 transition-all text-indigo-600">
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  )
}