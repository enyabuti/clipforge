'use client'

import * as React from 'react'
import { cn } from '../lib/utils'

interface WaveformProps extends React.HTMLAttributes<HTMLDivElement> {
  peaks?: number[]
  currentTime?: number
  duration?: number
  onSeek?: (time: number) => void
  transcript?: Array<{
    start: number
    end: number
    text: string
  }>
  highlights?: Array<{
    start: number
    end: number
    color?: string
  }>
}

const Waveform = React.forwardRef<HTMLDivElement, WaveformProps>(
  ({ className, peaks = [], currentTime = 0, duration = 100, onSeek, transcript = [], highlights = [], ...props }, ref) => {
    const canvasRef = React.useRef<HTMLCanvasElement>(null)
    const containerRef = React.useRef<HTMLDivElement>(null)
    const [hoveredTime, setHoveredTime] = React.useState<number | null>(null)

    const handleClick = React.useCallback((event: React.MouseEvent) => {
      if (!containerRef.current || !onSeek) return
      
      const rect = containerRef.current.getBoundingClientRect()
      const x = event.clientX - rect.left
      const percentage = x / rect.width
      const time = percentage * duration
      
      onSeek(time)
    }, [duration, onSeek])

    const handleMouseMove = React.useCallback((event: React.MouseEvent) => {
      if (!containerRef.current) return
      
      const rect = containerRef.current.getBoundingClientRect()
      const x = event.clientX - rect.left
      const percentage = x / rect.width
      const time = percentage * duration
      
      setHoveredTime(time)
    }, [duration])

    const handleMouseLeave = React.useCallback(() => {
      setHoveredTime(null)
    }, [])

    React.useEffect(() => {
      const canvas = canvasRef.current
      if (!canvas) return

      const ctx = canvas.getContext('2d')
      if (!ctx) return

      const dpr = window.devicePixelRatio || 1
      const rect = canvas.getBoundingClientRect()
      
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.scale(dpr, dpr)

      // Clear canvas
      ctx.clearRect(0, 0, rect.width, rect.height)

      // Draw background grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)'
      ctx.lineWidth = 1
      for (let i = 0; i <= 10; i++) {
        const x = (i / 10) * rect.width
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, rect.height)
        ctx.stroke()
      }

      // Draw highlight regions
      highlights.forEach(highlight => {
        const startX = (highlight.start / duration) * rect.width
        const endX = (highlight.end / duration) * rect.width
        
        ctx.fillStyle = highlight.color || 'rgba(246, 201, 69, 0.2)'
        ctx.fillRect(startX, 0, endX - startX, rect.height)
      })

      // Draw waveform
      if (peaks.length > 0) {
        const barWidth = rect.width / peaks.length
        
        peaks.forEach((peak, index) => {
          const x = index * barWidth
          const height = peak * rect.height * 0.8
          const y = (rect.height - height) / 2
          
          // Color bars based on playback position
          const timeAtBar = (index / peaks.length) * duration
          const isPlayed = timeAtBar <= currentTime
          
          ctx.fillStyle = isPlayed 
            ? '#F6C945' // Primary color for played portion
            : 'rgba(255, 255, 255, 0.3)' // Muted for unplayed
          
          ctx.fillRect(x, y, Math.max(barWidth - 1, 1), height)
        })
      } else {
        // Fallback: simple bars
        const barCount = 100
        const barWidth = rect.width / barCount
        
        for (let i = 0; i < barCount; i++) {
          const x = i * barWidth
          const height = (Math.sin(i * 0.1) * 0.5 + 0.5) * rect.height * 0.6
          const y = (rect.height - height) / 2
          
          const timeAtBar = (i / barCount) * duration
          const isPlayed = timeAtBar <= currentTime
          
          ctx.fillStyle = isPlayed 
            ? '#F6C945'
            : 'rgba(255, 255, 255, 0.3)'
          
          ctx.fillRect(x, y, Math.max(barWidth - 1, 1), height)
        }
      }

      // Draw playhead
      const playheadX = (currentTime / duration) * rect.width
      ctx.strokeStyle = '#F6C945'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(playheadX, 0)
      ctx.lineTo(playheadX, rect.height)
      ctx.stroke()

      // Draw shadow for playhead
      ctx.shadowColor = '#F6C945'
      ctx.shadowBlur = 10
      ctx.stroke()
      ctx.shadowBlur = 0

      // Draw hover indicator
      if (hoveredTime !== null) {
        const hoverX = (hoveredTime / duration) * rect.width
        ctx.strokeStyle = 'rgba(246, 201, 69, 0.5)'
        ctx.lineWidth = 1
        ctx.setLineDash([2, 2])
        ctx.beginPath()
        ctx.moveTo(hoverX, 0)
        ctx.lineTo(hoverX, rect.height)
        ctx.stroke()
        ctx.setLineDash([])
      }
    }, [peaks, currentTime, duration, highlights, hoveredTime])

    return (
      <div
        ref={containerRef}
        className={cn(
          'relative w-full h-16 bg-muted/30 rounded-lg overflow-hidden cursor-pointer backdrop-blur-sm',
          className
        )}
        onClick={handleClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        {...props}
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full"
          style={{ width: '100%', height: '100%' }}
        />
        
        {/* Tooltip for hovered time */}
        {hoveredTime !== null && (
          <div 
            className="absolute top-0 transform -translate-x-1/2 -translate-y-full mb-2 px-2 py-1 bg-black/80 text-white text-xs rounded pointer-events-none"
            style={{ left: `${(hoveredTime / duration) * 100}%` }}
          >
            {Math.floor(hoveredTime / 60)}:{Math.floor(hoveredTime % 60).toString().padStart(2, '0')}
          </div>
        )}
      </div>
    )
  }
)
Waveform.displayName = 'Waveform'

export { Waveform }