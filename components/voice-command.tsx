"use client"

import { useState, useEffect } from "react"
import { Mic, MicOff, Volume2, Languages, X, Loader2, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription 
} from "@/components/ui/dialog"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useSpeechRecognition, SUPPORTED_LANGUAGES, type SupportedLanguage } from "@/hooks/use-speech-recognition"
import { cn } from "@/lib/utils"

interface VoiceCommandProps {
  onCommand?: (command: string, intent: string) => void
  className?: string
  size?: "sm" | "md" | "lg"
  showLanguageSelector?: boolean
}

export function VoiceCommand({ 
  onCommand, 
  className,
  size = "md",
  showLanguageSelector = true 
}: VoiceCommandProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [commandHistory, setCommandHistory] = useState<string[]>([])
  
  const {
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
  } = useSpeechRecognition({
    continuous: false,
    onResult: (text, isFinal) => {
      if (isFinal && text.trim()) {
        const { intent } = detectIntent(text)
        setCommandHistory(prev => [...prev.slice(-4), text])
        onCommand?.(text, intent)
      }
    },
  })

  const handleToggleListening = () => {
    if (isListening) {
      stopListening()
    } else {
      resetTranscript()
      startListening()
    }
  }

  const sizeClasses = {
    sm: "w-10 h-10",
    md: "w-12 h-12",
    lg: "w-14 h-14",
  }

  const iconSizes = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  }

  if (!isSupported) {
    return (
      <Button
        variant="outline"
        size="icon"
        disabled
        className={cn(sizeClasses[size], "rounded-xl bg-transparent", className)}
        title="Reconnaissance vocale non supportee"
      >
        <MicOff className={iconSizes[size]} />
      </Button>
    )
  }

  return (
    <>
      <Button
        variant={isListening ? "default" : "secondary"}
        size="icon"
        onClick={() => setIsOpen(true)}
        className={cn(
          sizeClasses[size],
          "rounded-xl transition-all",
          isListening && "animate-pulse bg-primary",
          className
        )}
        aria-label="Commande vocale"
      >
        <Mic className={iconSizes[size]} />
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Mic className="w-5 h-5 text-primary" />
              Commande Vocale
            </DialogTitle>
            <DialogDescription>
              Parlez pour rechercher ou commander. Nous comprenons le Francais, Anglais, Soussou, Pular et Malinke.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Language Selector */}
            {showLanguageSelector && (
              <div className="flex items-center gap-3">
                <Languages className="w-5 h-5 text-muted-foreground" />
                <Select 
                  value={currentLanguage} 
                  onValueChange={(v) => setLanguage(v as SupportedLanguage)}
                >
                  <SelectTrigger className="flex-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {SUPPORTED_LANGUAGES.map((lang) => (
                      <SelectItem key={lang.code} value={lang.code}>
                        {lang.nativeName} ({lang.name})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Voice Input Area */}
            <div className="relative">
              <div 
                className={cn(
                  "relative flex flex-col items-center justify-center p-8 rounded-2xl border-2 border-dashed transition-all",
                  isListening 
                    ? "border-primary bg-primary/5" 
                    : "border-border bg-muted/30"
                )}
              >
                {/* Microphone Button */}
                <button
                  onClick={handleToggleListening}
                  className={cn(
                    "w-20 h-20 rounded-full flex items-center justify-center transition-all",
                    isListening 
                      ? "bg-primary text-primary-foreground scale-110" 
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/90"
                  )}
                >
                  {isListening ? (
                    <div className="relative">
                      <Mic className="w-8 h-8" />
                      <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                    </div>
                  ) : (
                    <Mic className="w-8 h-8" />
                  )}
                </button>

                {/* Sound Wave Animation */}
                {isListening && (
                  <div className="flex items-center gap-1 mt-4">
                    {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                      <div 
                        key={i}
                        className="w-1 bg-primary rounded-full animate-pulse"
                        style={{ 
                          height: `${12 + Math.sin(i) * 12}px`,
                          animationDelay: `${i * 0.1}s`,
                          animationDuration: "0.5s"
                        }}
                      />
                    ))}
                  </div>
                )}

                {/* Status Text */}
                <p className={cn(
                  "mt-4 text-sm font-medium",
                  isListening ? "text-primary" : "text-muted-foreground"
                )}>
                  {isListening ? "Ecoute en cours..." : "Appuyez pour parler"}
                </p>

                {/* Transcript Display */}
                {(transcript || finalTranscript) && (
                  <div className="mt-4 p-3 bg-card rounded-xl border border-border w-full">
                    <p className="text-sm text-muted-foreground">Vous avez dit:</p>
                    <p className="font-medium text-foreground">
                      {transcript || finalTranscript}
                    </p>
                  </div>
                )}

                {/* Error Display */}
                {error && (
                  <div className="mt-4 p-3 bg-destructive/10 rounded-xl border border-destructive/20 w-full">
                    <p className="text-sm text-destructive">{error}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Example Commands */}
            <div>
              <p className="text-sm text-muted-foreground mb-2">Exemples de commandes:</p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Je veux du riz sauce arachide",
                  "Trouver restaurant pres de moi",
                  "Deux portions de mafe",
                  "Commande pour emporter"
                ].map((example, index) => (
                  <button
                    key={index}
                    onClick={() => onCommand?.(example, "order")}
                    className="px-3 py-1.5 bg-muted rounded-full text-sm text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors"
                  >
                    &quot;{example}&quot;
                  </button>
                ))}
              </div>
            </div>

            {/* Command History */}
            {commandHistory.length > 0 && (
              <div>
                <p className="text-sm text-muted-foreground mb-2">Historique:</p>
                <div className="space-y-1">
                  {commandHistory.slice().reverse().map((cmd, index) => (
                    <div 
                      key={index}
                      className="flex items-center gap-2 text-sm p-2 bg-muted/50 rounded-lg"
                    >
                      <CheckCircle2 className="w-4 h-4 text-secondary" />
                      <span className="text-foreground">{cmd}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex justify-between items-center pt-4 border-t border-border">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Volume2 className="w-4 h-4" />
              <span>Parlez clairement</span>
            </div>
            <Button variant="outline" onClick={() => setIsOpen(false)} className="bg-transparent">
              Fermer
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
