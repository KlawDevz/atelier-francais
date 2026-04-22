"use client"

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, CheckCircle2, AlertCircle, RefreshCw, PenTool } from 'lucide-react'

type Correction = {
  message: string
  shortMessage: string
  replacements: { value: string }[]
  offset: number
  length: number
  context: {
    text: string
    offset: number
    length: number
  }
}

export default function AnalyseurPhrases() {
  const [text, setText] = useState('')
  const [corrections, setCorrections] = useState<Correction[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [hasAnalyzed, setHasAnalyzed] = useState(false)

  const handleAnalyze = async () => {
    if (!text.trim()) return

    setIsAnalyzing(true)
    setHasAnalyzed(false)
    setCorrections([])

    try {
      // Appel à l'API publique et gratuite de LanguageTool
      const response = await fetch('https://api.languagetoolplus.com/v2/check', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          text: text,
          language: 'fr', // On force la détection du français
        }),
      })

      if (!response.ok) throw new Error('Erreur API LanguageTool')

      const data = await response.json()
      setCorrections(data.matches || [])
    } catch (error) {
      console.error("Erreur lors de l'analyse:", error)
      alert("L'analyseur est indisponible pour le moment. Veuillez réessayer plus tard.")
    } finally {
      setIsAnalyzing(false)
      setHasAnalyzed(true)
    }
  }

  // Fonction utilitaire pour appliquer la première suggestion
  const applyCorrection = (correction: Correction) => {
    if (!correction.replacements || correction.replacements.length === 0) return
    
    const suggestion = correction.replacements[0].value
    const before = text.substring(0, correction.offset)
    const after = text.substring(correction.offset + correction.length)
    
    const newText = before + suggestion + after
    setText(newText)
    
    // On relance l'analyse automatiquement après correction
    // ou on nettoie simplement cette correction (plus rapide)
    setCorrections(corrections.filter(c => c !== correction).map(c => {
       // Ajuster les offsets des autres corrections si nécessaire
       if (c.offset > correction.offset) {
         const diff = suggestion.length - correction.length
         return { ...c, offset: c.offset + diff }
       }
       return c
    }))
  }

  return (
    <div className="min-h-screen bg-slate-50 p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between mb-8 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-slate-600">
              <Link href="/adult" className="flex items-center"><ArrowLeft className="w-5 h-5 mr-2" /> Retour</Link>
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Analyseur de Phrases</h1>
              <p className="text-slate-500 text-sm">Correction grammaticale et orthographique</p>
            </div>
          </div>
        </header>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <Card className="border-indigo-100 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg text-slate-800">Texte à analyser</CardTitle>
                <CardDescription>Collez votre phrase ou email en français ici.</CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea 
                  placeholder="Ex: Bonjour, je vous envoie ce email pour vous informé..."
                  className="min-h-[250px] resize-y mb-4 text-base leading-relaxed border-slate-300 focus:border-indigo-400 focus:ring-indigo-400"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
                <Button 
                  onClick={handleAnalyze} 
                  disabled={isAnalyzing || !text.trim()}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white"
                >
                  {isAnalyzing ? (
                    <><RefreshCw className="mr-2 h-4 w-4 animate-spin" /> Analyse en cours...</>
                  ) : (
                    'Analyser le texte'
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          <div>
            {hasAnalyzed && corrections.length === 0 ? (
              <Card className="bg-green-50 border-green-200 shadow-sm h-full flex flex-col justify-center items-center text-center p-8">
                <CheckCircle2 className="w-16 h-16 text-green-500 mb-4" />
                <h3 className="text-xl font-bold text-green-800 mb-2">Parfait !</h3>
                <p className="text-green-600">Aucune erreur n'a été détectée dans ce texte.</p>
              </Card>
            ) : null}

            {corrections.length > 0 ? (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-800 flex items-center">
                  <AlertCircle className="w-5 h-5 text-amber-500 mr-2" />
                  {corrections.length} correction{corrections.length > 1 ? 's' : ''} suggérée{corrections.length > 1 ? 's' : ''}
                </h3>
                
                {corrections.map((correction, index) => (
                  <Card key={index} className="border-amber-200 bg-white shadow-sm overflow-hidden">
                    <div className="bg-amber-50 px-4 py-2 border-b border-amber-100 flex justify-between items-center">
                      <span className="text-xs font-semibold text-amber-800 uppercase tracking-wider">
                        Erreur potentielle
                      </span>
                    </div>
                    <CardContent className="p-4">
                      <p className="text-slate-700 text-sm mb-3">
                        <span className="font-bold">Message :</span> {correction.message}
                      </p>
                      
                      <div className="bg-slate-50 p-3 rounded text-sm font-mono mb-4 text-slate-600 border border-slate-200">
                        {correction.context.text.substring(0, correction.context.offset)}
                        <span className="bg-rose-200 text-rose-900 px-1 py-0.5 rounded font-bold underline decoration-rose-400 decoration-wavy decoration-2">
                          {correction.context.text.substring(correction.context.offset, correction.context.offset + correction.context.length)}
                        </span>
                        {correction.context.text.substring(correction.context.offset + correction.context.length)}
                      </div>

                      {correction.replacements && correction.replacements.length > 0 && (
                        <div>
                          <p className="text-xs text-slate-500 mb-2 uppercase font-semibold">Suggestions :</p>
                          <div className="flex flex-wrap gap-2">
                            {correction.replacements.slice(0, 3).map((rep, idx) => (
                              <Button 
                                key={idx} 
                                variant="outline" 
                                size="sm"
                                onClick={() => applyCorrection(correction)}
                                className="bg-green-50 text-green-700 border-green-200 hover:bg-green-100 hover:text-green-800"
                              >
                                {rep.value}
                              </Button>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : null}

            {!hasAnalyzed && !isAnalyzing && (
              <div className="h-full flex flex-col justify-center items-center text-center p-8 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                <PenTool className="w-12 h-12 text-slate-300 mb-4" />
                <p className="text-slate-500">Les suggestions de correction apparaîtront ici.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}