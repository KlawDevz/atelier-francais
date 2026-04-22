"use client"

import { useState } from 'react'
import Link from 'next/link'
import vocabularyData from '@/data/kids/vocabulary.json'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Volume2, ArrowLeft } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function ArbreAMots() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  
  const playSound = (text: string, lang = 'fr-FR') => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      // Nettoyer les utterances précédentes
      window.speechSynthesis.cancel()
      
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = lang
      utterance.rate = 0.8 // Un peu plus lent pour les enfants
      utterance.pitch = 1.1 // Voix un peu plus aiguë
      
      window.speechSynthesis.speak(utterance)
    } else {
      alert("Désolé, ton navigateur ne peut pas parler ! 😢")
    }
  }

  return (
    <div className="min-h-screen bg-green-50 p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between mb-8 bg-white p-4 rounded-2xl shadow-sm border border-green-100">
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-green-700 hover:bg-green-50">
              <Link href="/kids" className="flex items-center">
                <ArrowLeft className="w-5 h-5 mr-2" /> Retour
              </Link>
            </Button>
            <h1 className="text-2xl font-bold text-green-900" style={{ fontFamily: '"Comic Sans MS", "Quicksand", sans-serif' }}>
              🌳 L'Arbre à Mots
            </h1>
          </div>
          <div className="text-2xl">🦊</div>
        </header>

        {/* Mode Sélection de Catégorie */}
        <AnimatePresence mode="wait">
          {!activeCategory ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
            >
              {vocabularyData.categories.map((cat) => (
                <Card 
                  key={cat.id} 
                  className={`border-4 cursor-pointer hover:scale-105 transition-transform ${cat.color} overflow-hidden relative rounded-3xl`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  <CardContent className="p-8 flex flex-col items-center justify-center min-h-[200px]">
                    <div className="text-7xl mb-4 bg-white/50 w-32 h-32 rounded-full flex items-center justify-center shadow-sm">
                      {cat.icon}
                    </div>
                    <h2 className="text-xl font-bold text-center" style={{ fontFamily: '"Comic Sans MS", "Quicksand", sans-serif' }}>
                      {cat.title}
                    </h2>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          ) : (
            /* Mode Mots */
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: 20 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-green-800" style={{ fontFamily: '"Comic Sans MS", "Quicksand", sans-serif' }}>
                  {vocabularyData.categories.find(c => c.id === activeCategory)?.icon} 
                  {' '}
                  {vocabularyData.categories.find(c => c.id === activeCategory)?.title}
                </h2>
                <Button 
                  variant="outline" 
                  onClick={() => setActiveCategory(null)}
                  className="bg-white border-green-200 text-green-700 rounded-full font-bold px-6"
                >
                  Changer de thème
                </Button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
                {vocabularyData.categories
                  .find(c => c.id === activeCategory)?.words
                  .map((word) => (
                    <motion.div 
                      key={word.id}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-white rounded-3xl p-6 border-4 border-green-100 shadow-sm hover:border-green-400 hover:shadow-md transition-colors flex flex-col items-center justify-center cursor-pointer relative overflow-hidden group"
                      onClick={() => playSound(word.soundText)}
                    >
                      <div className="absolute top-2 right-2 bg-green-100 text-green-700 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                        <Volume2 className="w-4 h-4" />
                      </div>
                      <div className="text-[80px] leading-none mb-4 transform group-hover:-translate-y-2 transition-transform">
                        {word.image}
                      </div>
                      <div className="w-full text-center mt-2 border-t-2 border-green-50 pt-4">
                        <h3 className="text-xl font-bold text-green-900 mb-1" style={{ fontFamily: '"Comic Sans MS", "Quicksand", sans-serif' }}>
                          {word.fr}
                        </h3>
                        <p className="text-green-500 text-sm font-medium">{word.en}</p>
                      </div>
                    </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}