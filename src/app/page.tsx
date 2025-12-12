import { Header } from '@/components/Header'
import { Carousel } from '@/components/Carousel'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300">
      
      {}
      <Header />

      {}
      <main className="flex-grow">
        
        {}
        <section className="py-16 px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
              Momentos em Foco
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Uma vitrine visual alimentada pela API do Unsplash, projetada com foco em 
              performance, boas práticas e acessibilidade.
            </p>
          </div>
        </section>

        {}
        <Carousel />
        
      </main>

      {}
      <footer className="border-t py-8 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-4 text-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} LensView - Teste Técnico Next.js</p>
          <p className="mt-1">Imagens via Unsplash API</p>
        </div>
      </footer>
    </div>
  )
}