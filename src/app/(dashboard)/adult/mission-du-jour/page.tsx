"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, CheckCircle, Volume2 } from 'lucide-react'

// Utilitaire pour extraire le frontmatter du markdown (très simple pour le MVP sans librairie lourde)
const parseFrontmatter = (mdContent: string) => {
  const match = mdContent.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match) return { meta: {}, content: mdContent }
  
  const frontmatter = match[1]
  const content = match[2]
  
  const meta: Record<string, string> = {}
  frontmatter.split('\n').forEach(line => {
    const parts = line.split(':')
    if (parts.length >= 2) {
      const key = parts[0].trim()
      const value = parts.slice(1).join(':').trim().replace(/^"/, '').replace(/"$/, '')
      meta[key] = value
    }
  })
  
  return { meta, content }
}

export default function MissionDuJour() {
  const [lessonContent, setLessonContent] = useState('')
  const [lessonMeta, setLessonMeta] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(true)
  const [isCompleted, setIsCompleted] = useState(false)

  useEffect(() => {
    const fetchLesson = async () => {
      try {
        const res = await fetch('/lessons/adult/mission1.md')
        const text = await res.text()
        const { meta, content } = parseFrontmatter(text)
        setLessonMeta(meta)
        setLessonContent(content)
        
        // Vérifier dans le localStorage si c'est terminé
        const completed = localStorage.getItem('mission_1_completed')
        if (completed) setIsCompleted(true)
      } catch (err) {
        console.error("Erreur de chargement de la leçon", err)
      } finally {
        setIsLoading(false)
      }
    }
    fetchLesson()
  }, [])

  const markAsCompleted = () => {
    localStorage.setItem('mission_1_completed', 'true')
    setIsCompleted(true)
  }
  
  const playDialogue = () => {
     // Simulation: la vraie app jouerait le fichier audio défini dans lessonMeta.audio
     alert("Fonctionnalité Audio: Lecture du dialogue via " + (lessonMeta.audio || "Synthèse vocale"))
  }

  if (isLoading) return <div className="p-8 text-center text-slate-500">Chargement de la mission...</div>

  return (
    <div className="min-h-screen bg-slate-50 p-8 font-sans">
      <div className="max-w-3xl mx-auto">
        <header className="flex items-center justify-between mb-8">
          <Button variant="ghost" className="text-slate-600">
            <Link href="/adult" className="flex items-center"><ArrowLeft className="w-5 h-5 mr-2" /> Retour</Link>
          </Button>
          <div className="flex items-center gap-2">
            <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full uppercase">
              Niveau {lessonMeta.level || 'A1'}
            </span>
          </div>
        </header>

        <Card className="border-slate-200 shadow-sm overflow-hidden mb-8">
          <div className="bg-blue-600 text-white p-8">
            <h1 className="text-3xl font-bold mb-2">{lessonMeta.title || 'Mission du Jour'}</h1>
            <p className="text-blue-100">Votre leçon de français professionnel</p>
          </div>
          
          <CardContent className="p-8">
            <div className="prose prose-slate max-w-none prose-headings:text-slate-800 prose-strong:text-slate-900 prose-a:text-blue-600">
              <div className="flex justify-end mb-4">
                <Button variant="outline" size="sm" onClick={playDialogue} className="text-blue-600 border-blue-200 hover:bg-blue-50">
                  <Volume2 className="w-4 h-4 mr-2" />
                  Écouter le dialogue
                </Button>
              </div>
              <ReactMarkdown>{lessonContent}</ReactMarkdown>
            </div>
            
            <div className="mt-12 pt-8 border-t border-slate-200 flex justify-center">
              {isCompleted ? (
                <div className="flex items-center text-green-600 font-bold bg-green-50 px-6 py-3 rounded-full border border-green-200">
                  <CheckCircle className="w-6 h-6 mr-2" />
                  Mission accomplie !
                </div>
              ) : (
                <Button onClick={markAsCompleted} className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-6 rounded-full text-lg">
                  Marquer comme terminé
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}