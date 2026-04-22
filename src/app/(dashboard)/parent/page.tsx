import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default async function ParentDashboard() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Protection de sécurité supplémentaire (déjà faite dans middleware mais double sécurité)
  if (!user || user.email !== 'james@example.com') {
    redirect('/hub')
  }

  // Pour le MVP, on simule les données des enfants. 
  // Dans la phase 2, on les récupérera depuis Supabase.
  const childrenData = [
    { name: "Fille 1", email: "fille1@example.com", lastActivity: "Aujourd'hui à 14h30", module: "L'Arbre à Mots", wordsLearned: 15, plants: 3 },
    { name: "Fille 2", email: "fille2@example.com", lastActivity: "Hier à 18h15", module: "L'Arbre à Mots", wordsLearned: 8, plants: 1 },
    { name: "Fille 3", email: "fille3@example.com", lastActivity: "Le 20 Avril", module: "Le Micro Magique", wordsLearned: 22, plants: 5 },
  ]

  return (
    <div className="min-h-screen bg-slate-50 p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-12 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Tableau de Bord Parent</h1>
            <p className="text-slate-500">Suivez la progression de vos filles en français.</p>
          </div>
          <Button variant="outline" className="bg-white">
            <Link href="/hub">🏠 Retour au Hub</Link>
          </Button>
        </header>

        {/* Statistiques globales */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="border-green-200 bg-green-50 shadow-sm">
            <CardContent className="pt-6 text-center">
              <div className="text-4xl mb-2">🌱</div>
              <div className="text-3xl font-bold text-green-800">9</div>
              <p className="text-green-600 font-medium">Plantes dans le jardin</p>
            </CardContent>
          </Card>
          <Card className="border-blue-200 bg-blue-50 shadow-sm">
            <CardContent className="pt-6 text-center">
              <div className="text-4xl mb-2">📚</div>
              <div className="text-3xl font-bold text-blue-800">45</div>
              <p className="text-blue-600 font-medium">Mots appris au total</p>
            </CardContent>
          </Card>
          <Card className="border-purple-200 bg-purple-50 shadow-sm">
            <CardContent className="pt-6 text-center flex flex-col justify-center">
              <p className="text-purple-800 font-bold mb-4">Besoin d'un nouveau thème ?</p>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white w-full">
                Suggérer un thème
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Détail par enfant */}
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Progression Individuelle</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {childrenData.map((child, idx) => (
            <Card key={idx} className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="bg-slate-50 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-xl shadow-sm">👧</div>
                  <div>
                    <CardTitle className="text-lg text-slate-800">{child.name}</CardTitle>
                    <CardDescription className="text-xs">{child.email}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Dernière Activité</p>
                  <p className="text-sm font-medium text-slate-700">{child.lastActivity}</p>
                  <p className="text-xs text-slate-500">Module: {child.module}</p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">{child.wordsLearned}</p>
                    <p className="text-[10px] uppercase font-bold text-slate-500">Mots</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">{child.plants}</p>
                    <p className="text-[10px] uppercase font-bold text-slate-500">Plantes</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}