"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { SpeechRecognition, SpeechRecognitionEvent, SpeechRecognitionErrorEvent } from "web-speech-api"

export type SupportedLanguage = "fr-FR" | "en-US" | "ff-SN" | "sus-GN" | "man-GN"

interface LanguageConfig {
  code: SupportedLanguage
  name: string
  nativeName: string
  greetings: string[]
  commands: {
    search: string[]
    order: string[]
    cancel: string[]
    help: string[]
  }
}

export const SUPPORTED_LANGUAGES: LanguageConfig[] = [
  {
    code: "fr-FR",
    name: "French",
    nativeName: "Francais",
    greetings: ["Bonjour", "Salut", "Bonsoir"],
    commands: {
      search: ["chercher", "trouver", "rechercher"],
      order: ["commander", "je veux", "donner moi"],
      cancel: ["annuler", "supprimer", "enlever"],
      help: ["aide", "aidez-moi", "comment"],
    },
  },
  {
    code: "en-US",
    name: "English",
    nativeName: "English",
    greetings: ["Hello", "Hi", "Good day"],
    commands: {
      search: ["search", "find", "look for"],
      order: ["order", "I want", "give me"],
      cancel: ["cancel", "remove", "delete"],
      help: ["help", "assist", "how to"],
    },
  },
  {
    code: "ff-SN",
    name: "Pular",
    nativeName: "Pulaar",
    greetings: ["Jam waali", "A jaraama", "Tanaala"],
    commands: {
      search: ["yeewa", "yiita"],
      order: ["haaju", "mbeydaa"],
      cancel: ["haytude", "woppude"],
      help: ["ballal", "wallu"],
    },
  },
  {
    code: "sus-GN",
    name: "Soussou",
    nativeName: "Susu",
    greetings: ["Tana ma ala", "I ni ke", "I ni wali"],
    commands: {
      search: ["fen", "nya"],
      order: ["n'b'a fe", "a di n'ye"],
      cancel: ["a bole", "a kana"],
      help: ["deme", "n'deme"],
    },
  },
  {
    code: "man-GN",
    name: "Malinke",
    nativeName: "Maninka",
    greetings: ["I ni sogoma", "I ni tile", "I ni wula"],
    commands: {
      search: ["nyini", "kuna"],
      order: ["n'b'a fe", "a di n'ma"],
      cancel: ["boli", "bila"],
      help: ["deme", "deme ke"],
    },
  },
]

interface UseSpeechRecognitionOptions {
  language?: SupportedLanguage
  continuous?: boolean
  onResult?: (transcript: string, isFinal: boolean) => void
  onError?: (error: string) => void
}

interface UseSpeechRecognitionReturn {
  isListening: boolean
  transcript: string
  finalTranscript: string
  error: string | null
  isSupported: boolean
  startListening: () => void
  stopListening: () => void
  resetTranscript: () => void
  setLanguage: (lang: SupportedLanguage) => void
  currentLanguage: SupportedLanguage
  detectIntent: (text: string) => { intent: string; confidence: number }
}

export function useSpeechRecognition({
  language = "fr-FR",
  continuous = false,
  onResult,
  onError,
}: UseSpeechRecognitionOptions = {}): UseSpeechRecognitionReturn {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [finalTranscript, setFinalTranscript] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isSupported, setIsSupported] = useState(false)
  const [currentLanguage, setCurrentLanguage] = useState<SupportedLanguage>(language)
  
  const recognitionRef = useRef<SpeechRecognition | null>(null)

  // Check if SpeechRecognition is supported
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    setIsSupported(!!SpeechRecognition)
  }, [])

  // Initialize recognition
  useEffect(() => {
    if (!isSupported) return

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SpeechRecognition()
    
    recognition.continuous = continuous
    recognition.interimResults = true
    recognition.lang = currentLanguage
    recognition.maxAlternatives = 3

    recognition.onstart = () => {
      setIsListening(true)
      setError(null)
    }

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let interimTranscript = ""
      let finalText = ""

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i]
        if (result.isFinal) {
          finalText += result[0].transcript
        } else {
          interimTranscript += result[0].transcript
        }
      }

      setTranscript(interimTranscript)
      
      if (finalText) {
        setFinalTranscript(prev => prev + finalText)
        onResult?.(finalText, true)
      } else {
        onResult?.(interimTranscript, false)
      }
    }

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      let errorMessage = "Une erreur est survenue"
      switch (event.error) {
        case "no-speech":
          errorMessage = "Aucune parole detectee"
          break
        case "audio-capture":
          errorMessage = "Microphone non disponible"
          break
        case "not-allowed":
          errorMessage = "Permission microphone refusee"
          break
        case "network":
          errorMessage = "Erreur reseau"
          break
      }
      setError(errorMessage)
      setIsListening(false)
      onError?.(errorMessage)
    }

    recognition.onend = () => {
      setIsListening(false)
    }

    recognitionRef.current = recognition

    return () => {
      recognition.abort()
    }
  }, [isSupported, currentLanguage, continuous, onResult, onError])

  const startListening = useCallback(() => {
    if (recognitionRef.current && !isListening) {
      setTranscript("")
      setFinalTranscript("")
      setError(null)
      try {
        recognitionRef.current.start()
      } catch {
        // Recognition might already be running
      }
    }
  }, [isListening])

  const stopListening = useCallback(() => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop()
    }
  }, [isListening])

  const resetTranscript = useCallback(() => {
    setTranscript("")
    setFinalTranscript("")
  }, [])

  const setLanguage = useCallback((lang: SupportedLanguage) => {
    setCurrentLanguage(lang)
    if (recognitionRef.current) {
      recognitionRef.current.lang = lang
    }
  }, [])

  // Intent detection based on keywords
  const detectIntent = useCallback((text: string): { intent: string; confidence: number } => {
    const lowerText = text.toLowerCase()
    const langConfig = SUPPORTED_LANGUAGES.find(l => l.code === currentLanguage) || SUPPORTED_LANGUAGES[0]

    // Check for order intent
    for (const cmd of langConfig.commands.order) {
      if (lowerText.includes(cmd)) {
        return { intent: "order", confidence: 0.9 }
      }
    }

    // Check for search intent
    for (const cmd of langConfig.commands.search) {
      if (lowerText.includes(cmd)) {
        return { intent: "search", confidence: 0.85 }
      }
    }

    // Check for cancel intent
    for (const cmd of langConfig.commands.cancel) {
      if (lowerText.includes(cmd)) {
        return { intent: "cancel", confidence: 0.9 }
      }
    }

    // Check for help intent
    for (const cmd of langConfig.commands.help) {
      if (lowerText.includes(cmd)) {
        return { intent: "help", confidence: 0.85 }
      }
    }

    // Default to general query
    return { intent: "query", confidence: 0.5 }
  }, [currentLanguage])

  return {
    isListening,
    transcript,
    finalTranscript,
    error,
    isSupported,
    startListening,
    stopListening,
    resetTranscript,
    setLanguage,
    currentLanguage,
    detectIntent,
  }
}

// Type declarations for Web Speech API
declare global {
  interface Window {
    SpeechRecognition: typeof SpeechRecognition
    webkitSpeechRecognition: typeof SpeechRecognition
  }
}
