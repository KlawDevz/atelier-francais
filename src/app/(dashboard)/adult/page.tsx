import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Briefcase, BookOpen, PenTool, PlayCircle } from 'lucide-react'

export default function AdultHub() {
  return (
    <div className="min-h-screen bg-slate-50 p-8 font-sans">
      <div className="max-w-5xl mx-auto">
        <header className="flex items-center justify-between mb-12 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-1">Espace Professionnel</h1>
            <p className="text-slate-500">Bienvenue James. Que souhaitez-vous travailler aujourd'hui ?</p>
          </div>
          <Button variant="outline" className="bg-white">
            <Link href="/hub" className="flex items-center">🏠 Retour au Hub</Link>
          </Button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Mission du Jour */}
          <Link href="/adult/mission-du-jour" className="group">
            <Card className="h-full border border-slate-200 bg-white hover:border-blue-400 hover:shadow-md transition-all cursor-pointer">
              <CardHeader className="pb-2">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <PlayCircle className="w-6 h-6" />
                </div>
                <CardTitle className="text-xl text-slate-900">Mission du Jour</CardTitle>
                <CardDescription>Votre leçon quotidienne : "Au Café"</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 text-sm">
                  15 minutes pour améliorer votre compréhension orale et votre vocabulaire quotidien.
                </p>
                <div className="mt-4 flex items-center text-blue-600 text-sm font-medium">
                  Commencer <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </CardContent>
            </Card>
          </Link>

          {/* Analyseur de Phrases */}
          <Link href="/adult/analyseur" className="group">
            <Card className="h-full border border-slate-200 bg-white hover:border-indigo-400 hover:shadow-md transition-all cursor-pointer">
              <CardHeader className="pb-2">
                <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <PenTool className="w-6 h-6" />
                </div>
                <CardTitle className="text-xl text-slate-900">Analyseur de Phrases</CardTitle>
                <CardDescription>Correction grammaticale instantanée</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 text-sm">
                  Collez vos emails professionnels ou vos phrases pour vérifier l'orthographe et la syntaxe.
                </p>
                <div className="mt-4 flex items-center text-indigo-600 text-sm font-medium">
                  Analyser un texte <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </CardContent>
            </Card>
          </Link>

          {/* Boîte à Outils */}
          <Card className="h-full border border-slate-200 bg-slate-50 opacity-60 cursor-not-allowed">
            <CardHeader className="pb-2">
              <div className="w-12 h-12 bg-slate-200 text-slate-600 rounded-lg flex items-center justify-center mb-4">
                <Briefcase className="w-6 h-6" />
              </div>
              <CardTitle className="text-xl text-slate-900">Boîte à Outils Pros</CardTitle>
              <CardDescription>Modèles d'emails et expressions</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 text-sm">
                Ressources pour le monde de l'entreprise.
              </p>
              <span className="mt-4 inline-block bg-slate-200 text-slate-700 text-xs font-bold px-2 py-1 rounded">Bientôt disponible</span>
            </CardContent>
          </Card>

          {/* Bibliothèque Média */}
          <Card className="h-full border border-slate-200 bg-slate-50 opacity-60 cursor-not-allowed">
            <CardHeader className="pb-2">
              <div className="w-12 h-12 bg-slate-200 text-slate-600 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6" />
              </div>
              <CardTitle className="text-xl text-slate-900">Bibliothèque Média</CardTitle>
              <CardDescription>Podcasts et vidéos recommandés</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 text-sm">
                Ressources externes pour l'immersion.
              </p>
              <span className="mt-4 inline-block bg-slate-200 text-slate-700 text-xs font-bold px-2 py-1 rounded">Bientôt disponible</span>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}