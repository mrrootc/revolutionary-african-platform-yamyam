"use client"

import { useState, useCallback } from "react"
import { Search, Mic, X, Loader2, Languages, CheckCircle2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { useSpeechRecognition, SUPPORTED_LANGUAGES, type SupportedLanguage } from "@/hooks/use-speech-recognition"

const suggestions = [
  "Riz sauce feuille",
  "Mafe poulet",
  "Jollof rice",
  "Attieke poisson",
  "Brochettes",
  "Thieboudienne",
]

const voicePromptsByLanguage: Record<string, string[]> = {
  "fr-FR": [
    "Je veux du riz sauce arachide",
    "Deux portions de mafe",
    "Commande pour emporter",
  ],
  "en-US": [
    "I want rice with peanut sauce",
    "Two portions of mafe",
    "Order for takeaway",
  ],
  "ff-SN": [
    "Mbeydaa maaro",
    "Haaju nyaamdu",
    "A hoddaa dum",
  ],
  "sus-GN": [
    "N'b'a fe malo",
    "Kini firin",
    "A xanin na",
  ],
  "man-GN": [
    "N'b'a fe malo",
    "Mafe fila",
    "Ta bolo",
  ],
}

export function OrderSearch() {
  const [query, setQuery] = useState("")
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [showLanguageSelector, setShowLanguageSelector] = useState(false)
  const [lastCommand, setLastCommand] = useState<string | null>(null)
  const [isVoiceActive, setIsVoiceActive] = useState(false)
  const [voiceText, setVoiceText] = useState("")

  const handleVoiceResult = useCallback((text: string, isFinal: boolean) => {
    if (isFinal && text.trim()) {
      setQuery(text)
      setLastCommand(text)
      setTimeout(() => setLastCommand(null), 3000)
    }
    setVoiceText(text)
    setIsVoiceActive(!isFinal)
  }, [])

  const {
    isListening,
    transcript,
    error,
    isSupported,
    startListening,
    stopListening,
    currentLanguage,
    setLanguage,
  } = useSpeechRecognition({
    continuous: false,
    onResult: handleVoiceResult,
  })

  const handleVoiceClick = () => {
    if (isListening) {
      stopListening()
    } else {
      startListening()
    }
  }

  const currentLangConfig = SUPPORTED_LANGUAGES.find(l => l.code === currentLanguage)
  const voicePrompts = voicePromptsByLanguage[currentLanguage] || voicePromptsByLanguage["fr-FR"]

  const filteredSuggestions = suggestions.filter(s => 
    s.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <section className="py-6">
      {/* Search Bar */}
      <div className="relative max-w-2xl mx-auto">
        <div className="relative flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Rechercher un plat, restaurant..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setShowSuggestions(e.target.value.length > 0)
              }}
              onFocus={() => setShowSuggestions(query.length > 0)}
              className="pl-12 pr-10 h-14 rounded-2xl border-border bg-card text-lg"
            />
            {query && (
              <button
                onClick={() => {
                  setQuery("")
                  setShowSuggestions(false)
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
          
          {/* Voice Button */}
          <button
            onClick={handleVoiceClick}
            disabled={isVoiceActive}
            className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all flex-shrink-0 ${
              isVoiceActive 
                ? "bg-primary text-primary-foreground animate-pulse" 
                : "bg-secondary text-secondary-foreground hover:bg-secondary/90"
            }`}
            aria-label="Commande vocale"
          >
            {isListening ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              <Mic className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Voice Feedback */}
        {isVoiceActive && (
          <div className="absolute top-full left-0 right-0 mt-2 p-4 bg-card rounded-2xl border border-border shadow-lg z-20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <Mic className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Parlez maintenant...</p>
                <p className="font-medium text-foreground">{voiceText}</p>
              </div>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div 
                    key={i}
                    className="w-1 bg-primary rounded-full animate-pulse"
                    style={{ 
                      height: `${12 + Math.random() * 16}px`,
                      animationDelay: `${i * 0.1}s`
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Search Suggestions */}
        {showSuggestions && !isVoiceActive && filteredSuggestions.length > 0 && (
          <div className="absolute top-full left-0 right-14 mt-2 bg-card rounded-2xl border border-border shadow-lg z-10 overflow-hidden">
            {filteredSuggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => {
                  setQuery(suggestion)
                  setShowSuggestions(false)
                }}
                className="w-full px-4 py-3 text-left hover:bg-muted flex items-center gap-3 text-foreground"
              >
                <Search className="w-4 h-4 text-muted-foreground" />
                {suggestion}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Voice Command Hints */}
      <div className="mt-4 max-w-2xl mx-auto">
        <p className="text-sm text-muted-foreground mb-2 text-center">
          Essayez de dire:
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {voicePrompts.map((prompt, index) => (
            <button
              key={index}
              onClick={() => setQuery(prompt)}
              className="px-4 py-2 bg-muted rounded-full text-sm text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors"
            >
              &quot;{prompt}&quot;
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
