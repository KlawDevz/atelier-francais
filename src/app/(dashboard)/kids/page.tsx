import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function KidsHub() {
  return (
    <div className="min-h-screen bg-green-50 p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm text-3xl">
              🦊
            </div>
            <div>
              <h1 className="text-3xl font-bold text-green-900" style={{ fontFamily: '"Comic Sans MS", "Quicksand", sans-serif' }}>
                Bonjour !
              </h1>
              <p className="text-green-700 font-medium">Choisis une activité pour t'amuser en français !</p>
            </div>
          </div>
          <Button variant="outline" className="bg-white border-green-200 text-green-700 hover:bg-green-100">
            <Link href="/hub" className="flex items-center">🏠 Retour</Link>
          </Button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* L'Arbre à Mots */}
          <Link href="/kids/arbre-a-mots" className="group">
            <Card className="h-full border-4 border-green-200 bg-white hover:border-green-400 hover:shadow-xl transition-all cursor-pointer rounded-3xl overflow-hidden relative">
              <div className="absolute top-0 left-0 w-full h-32 bg-green-100/50 -z-10 rounded-b-full"></div>
              <CardContent className="pt-8 flex flex-col items-center text-center z-10">
                <div className="text-7xl mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:-rotate-3 origin-bottom">🌳</div>
                <h2 className="text-xl font-bold text-green-800 mb-2" style={{ fontFamily: '"Comic Sans MS", "Quicksand", sans-serif' }}>L'Arbre à Mots</h2>
                <p className="text-green-600 text-sm">Apprends de nouveaux mots avec des images rigolotes !</p>
              </CardContent>
            </Card>
          </Link>

          {/* Le Micro Magique */}
          <Card className="h-full border-4 border-blue-200 bg-white hover:border-blue-400 transition-all rounded-3xl overflow-hidden relative opacity-70 grayscale">
             <div className="absolute top-0 left-0 w-full h-32 bg-blue-100/50 -z-10 rounded-b-full"></div>
             <CardContent className="pt-8 flex flex-col items-center text-center z-10">
               <div className="text-7xl mb-4">🎤</div>
               <h2 className="text-xl font-bold text-blue-800 mb-2" style={{ fontFamily: '"Comic Sans MS", "Quicksand", sans-serif' }}>Le Micro Magique</h2>
               <p className="text-blue-600 text-sm">Parle au renard pour tester ton accent !</p>
               <span className="mt-4 bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Bientôt</span>
             </CardContent>
          </Card>

          {/* Mini-Quêtes */}
          <Card className="h-full border-4 border-purple-200 bg-white hover:border-purple-400 transition-all rounded-3xl overflow-hidden relative opacity-70 grayscale">
             <div className="absolute top-0 left-0 w-full h-32 bg-purple-100/50 -z-10 rounded-b-full"></div>
             <CardContent className="pt-8 flex flex-col items-center text-center z-10">
               <div className="text-7xl mb-4">📖</div>
               <h2 className="text-xl font-bold text-purple-800 mb-2" style={{ fontFamily: '"Comic Sans MS", "Quicksand", sans-serif' }}>Histoires Magiques</h2>
               <p className="text-purple-600 text-sm">Aide les animaux dans leurs aventures.</p>
               <span className="mt-4 bg-purple-100 text-purple-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Bientôt</span>
             </CardContent>
          </Card>
        </div>

        {/* Le Jardin des Récompenses (Footer/Dashboard enfant) */}
        <div className="mt-16 bg-white rounded-3xl p-8 border-4 border-yellow-200 shadow-sm relative overflow-hidden">
           <div className="absolute -bottom-10 -right-10 text-[150px] opacity-10">🌻</div>
           <h2 className="text-2xl font-bold text-yellow-800 mb-4" style={{ fontFamily: '"Comic Sans MS", "Quicksand", sans-serif' }}>Ton Jardin Magique</h2>
           <p className="text-yellow-700 mb-6">Plante des graines en apprenant de nouveaux mots !</p>
           
           <div className="flex gap-4 p-6 bg-yellow-50 rounded-2xl border-2 border-yellow-100 min-h-[120px] items-end">
              {/* Plantes fictives pour l'instant */}
              <div className="text-4xl animate-bounce" style={{ animationDelay: '0.1s' }}>🌱</div>
              <div className="text-5xl -rotate-6">🌷</div>
              <div className="text-3xl">🌱</div>
           </div>
        </div>
      </div>
    </div>
  )
}