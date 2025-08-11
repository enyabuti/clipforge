'use client'

import * as React from 'react'
import { cn } from '../lib/utils'

interface TranscriptWord {
  start: number
  end: number
  text: string
  confidence?: number
}

interface KaraokeTranscriptProps extends React.HTMLAttributes<HTMLDivElement> {
  words: TranscriptWord[]
  currentTime: number
  onWordClick?: (word: TranscriptWord) => void
  highlightWords?: string[]
  maxLines?: number
}

const KaraokeTranscript = React.forwardRef<HTMLDivElement, KaraokeTranscriptProps>(
  ({ className, words, currentTime, onWordClick, highlightWords = [], maxLines = 5, ...props }, ref) => {
    const containerRef = React.useRef<HTMLDivElement>(null)
    const [visibleWords, setVisibleWords] = React.useState<TranscriptWord[]>([])

    // Calculate which words should be visible based on current time
    React.useEffect(() => {
      const currentIndex = words.findIndex(word => 
        currentTime >= word.start && currentTime <= word.end
      )

      if (currentIndex === -1) {
        // Show words around the current time
        const nearestIndex = words.findIndex(word => word.start > currentTime)
        const startIndex = Math.max(0, nearestIndex - 20)
        const endIndex = Math.min(words.length, nearestIndex + 20)
        setVisibleWords(words.slice(startIndex, endIndex))
      } else {
        // Show words around the current speaking word
        const wordsPerLine = 8
        const totalWords = wordsPerLine * maxLines
        const startIndex = Math.max(0, currentIndex - Math.floor(totalWords / 2))
        const endIndex = Math.min(words.length, startIndex + totalWords)
        setVisibleWords(words.slice(startIndex, endIndex))
      }
    }, [words, currentTime, maxLines])

    // Auto-scroll to keep current word in view
    React.useEffect(() => {
      const currentWordElement = containerRef.current?.querySelector(`[data-current="true"]`)
      if (currentWordElement && containerRef.current) {
        currentWordElement.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
          inline: 'nearest'
        })
      }
    }, [currentTime])

    const getWordClassName = (word: TranscriptWord) => {
      const isActive = currentTime >= word.start && currentTime <= word.end
      const isPast = currentTime > word.end
      const isHighlighted = highlightWords.some(hw => 
        word.text.toLowerCase().includes(hw.toLowerCase())
      )
      const hasLowConfidence = word.confidence && word.confidence < 0.8

      return cn(
        'inline-block px-1 py-0.5 m-0.5 rounded transition-all duration-200 cursor-pointer select-none',
        {
          // Active word (currently being spoken)
          'bg-primary text-primary-foreground font-semibold shadow-glow scale-105': isActive,
          
          // Past words (already spoken)
          'text-muted-foreground hover:text-foreground': isPast && !isActive,
          
          // Future words (not yet spoken)
          'text-foreground/70 hover:text-foreground hover:bg-muted/50': !isPast && !isActive,
          
          // Highlighted keywords
          'ring-2 ring-primary/50 bg-primary/10': isHighlighted && !isActive,
          
          // Low confidence words
          'border border-dashed border-yellow-500/50': hasLowConfidence,
        }
      )
    }

    const formatTime = (seconds: number) => {
      const mins = Math.floor(seconds / 60)
      const secs = Math.floor(seconds % 60)
      return `${mins}:${secs.toString().padStart(2, '0')}`
    }

    return (
      <div
        ref={ref}
        className={cn(
          'relative w-full max-h-40 overflow-y-auto scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent',
          className
        )}
        {...props}
      >
        <div
          ref={containerRef}
          className="p-4 leading-relaxed text-sm"
          style={{
            lineHeight: '2.2',
            maxHeight: `${maxLines * 2.2}em`,
          }}
        >
          {visibleWords.map((word, index) => {
            const isActive = currentTime >= word.start && currentTime <= word.end
            
            return (
              <span
                key={`${word.start}-${word.end}-${index}`}
                data-current={isActive}
                data-start={word.start}
                data-end={word.end}
                className={getWordClassName(word)}
                onClick={() => onWordClick?.(word)}
                title={`${formatTime(word.start)} - ${formatTime(word.end)}${
                  word.confidence ? ` (${Math.round(word.confidence * 100)}%)` : ''
                }`}
              >
                {word.text}
                {word.text.endsWith('.') || word.text.endsWith('!') || word.text.endsWith('?') ? (
                  <br />
                ) : (
                  ' '
                )}
              </span>
            )
          })}
        </div>

        {/* Progress indicator */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-muted">
          <div
            className="h-full bg-primary transition-all duration-300 ease-out"
            style={{
              width: `${Math.min(100, (currentTime / (words[words.length - 1]?.end || 1)) * 100)}%`
            }}
          />
        </div>

        {/* Word count and confidence stats */}
        {words.length > 0 && (
          <div className="absolute top-2 right-2 text-xs text-muted-foreground bg-background/80 backdrop-blur-sm rounded px-2 py-1">
            <span>{words.length} words</span>
            {words.some(w => w.confidence) && (
              <span className="ml-2">
                Avg: {Math.round((words.reduce((acc, w) => acc + (w.confidence || 1), 0) / words.length) * 100)}%
              </span>
            )}
          </div>
        )}
      </div>
    )
  }
)
KaraokeTranscript.displayName = 'KaraokeTranscript'

export { KaraokeTranscript }