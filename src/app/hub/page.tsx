import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default async function HubPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const isJames = user.email === 'james@example.com'

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Bienvenue</h1>
            <p className="text-slate-500">{user.email}</p>
          </div>
          <form action="/auth/signout" method="post">
            <Button variant="outline" type="submit">Se déconnecter</Button>
          </form>
        </header>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Espace Enfant - Accessible à tous */}
          <Link href="/kids" className="group">
            <Card className="h-full hover:shadow-xl transition-all border-green-200 bg-green-50/50">
              <CardHeader>
                <CardTitle className="text-green-700 text-2xl">Espace Enfant</CardTitle>
                <CardDescription>L'aventure commence ici !</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center py-8">
                <div className="w-32 h-32 bg-green-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-6xl">🦊</span>
                </div>
                <p className="text-green-800 text-center font-medium">Jeux, vocabulaire et histoires interactives.</p>
              </CardContent>
            </Card>
          </Link>

          {/* Espace Adulte - Accessible seulement à James */}
          {isJames && (
            <Link href="/adult" className="group">
              <Card className="h-full hover:shadow-xl transition-all border-blue-200 bg-blue-50/50">
                <CardHeader>
                  <CardTitle className="text-blue-700 text-2xl">Espace Adulte</CardTitle>
                  <CardDescription>Français professionnel et quotidien</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center py-8">
                  <div className="w-32 h-32 bg-blue-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <span className="text-6xl">💼</span>
                  </div>
                  <p className="text-blue-800 text-center font-medium">Missions du jour, outils pros et corrections.</p>
                </CardContent>
              </Card>
            </Link>
          )}

          {/* Dashboard Parent - Accessible seulement à James */}
          {isJames && (
            <Link href="/parent" className="group md:col-span-2 mt-4">
              <Card className="hover:shadow-lg transition-all border-purple-200 bg-purple-50/30">
                <CardHeader>
                  <CardTitle className="text-purple-700">Tableau de Bord Parent</CardTitle>
                  <CardDescription>Suivi de la progression des enfants</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}