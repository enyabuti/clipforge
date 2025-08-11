'use client'

import { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@clipforge/ui'
import { Button } from '@clipforge/ui'
import { Badge } from '@clipforge/ui'
import { Waveform, KaraokeTranscript } from '@clipforge/ui'
import { 
  Play, 
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Star,
  Clock,
  Target,
  Filter,
  Settings2,
  ArrowRight,
  CheckSquare,
  Square
} from 'lucide-react'

interface Moment {
  id: string
  start_s: number
  end_s: number
  score: number
  reason: string
  title_options: string[]
  keywords: string[]
  hook_type: 'insight' | 'punchline' | 'question' | 'story'
}

const mockMoments: Moment[] = [
  {
    id: '1',
    start_s: 145,
    end_s: 189,
    score: 0.92,
    reason: 'High-impact opener about salary negotiation myths',
    title_options: [
      'The #1 Salary Negotiation Myth Costing You Money',
      'Why Most People Fail at Salary Negotiation',
      'The Salary Mistake Everyone Makes'
    ],
    keywords: ['salary', 'negotiation', 'mistake', 'money'],
    hook_type: 'insight'
  },
  {
    id: '2', 
    start_s: 456,
    end_s: 498,
    score: 0.87,
    reason: 'Story about successful negotiation with specific numbers',
    title_options: [
      'How I Increased My Salary by $30K in One Call',
      'The Negotiation That Changed My Career',
      'From $80K to $110K: My Negotiation Story'
    ],
    keywords: ['salary', 'increase', '$30K', 'success'],
    hook_type: 'story'
  },
  {
    id: '3',
    start_s: 789,
    end_s: 834,
    score: 0.83,
    reason: 'Question hook about career advancement',
    title_options: [
      'Are You Undervaluing Yourself?',
      'What\'s Your Time Really Worth?',
      'Is Your Salary Holding Back Your Career?'
    ],
    keywords: ['undervaluing', 'worth', 'career'],
    hook_type: 'question'
  },
]

export default function HighlightsPage() {
  const [selectedMoments, setSelectedMoments] = useState<Set<string>>(new Set())
  const [currentTime, setCurrentTime] = useState(145)
  const [isPlaying, setIsPlaying] = useState(false)
  const [targetLength, setTargetLength] = useState<30 | 45 | 60>(30)
  const [filterScore, setFilterScore] = useState(0.7)

  const filteredMoments = useMemo(() => {
    return mockMoments.filter(moment => moment.score >= filterScore)
  }, [filterScore])

  const toggleMomentSelection = (momentId: string) => {
    const newSelected = new Set(selectedMoments)
    if (newSelected.has(momentId)) {
      newSelected.delete(momentId)
    } else {
      newSelected.add(momentId)
    }
    setSelectedMoments(newSelected)
  }

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getHookTypeColor = (type: string) => {
    switch (type) {
      case 'insight': return 'bg-blue-500/20 text-blue-300 border-blue-500/30'
      case 'story': return 'bg-green-500/20 text-green-300 border-green-500/30'
      case 'question': return 'bg-purple-500/20 text-purple-300 border-purple-500/30'
      case 'punchline': return 'bg-orange-500/20 text-orange-300 border-orange-500/30'
      default: return 'bg-muted text-muted-foreground'
    }
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="border-b border-border/50 bg-card/20 backdrop-blur-xl">
        <div className="p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
                Highlights
              </h1>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-xs font-medium text-primary">AI Detection</span>
              </div>
            </div>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Select the best moments to turn into viral clips • {filteredMoments.length} moments detected
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 lg:p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Action Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" onClick={() => setSelectedMoments(new Set())}>
                Clear All
              </Button>
              <Button variant="outline" size="sm" onClick={() => setSelectedMoments(new Set(filteredMoments.map(m => m.id)))}>
                Select All
              </Button>
              <span className="text-sm text-muted-foreground">
                {selectedMoments.size} selected
              </span>
            </div>
            
            <Button 
              className="gap-2 bg-gradient-to-r from-primary to-accent" 
              disabled={selectedMoments.size === 0}
            >
              <ArrowRight className="h-4 w-4" />
              Generate Clips ({selectedMoments.size})
            </Button>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
            {/* Moments List */}
            <div className="xl:col-span-1 space-y-4">
              <Card className="border-border/50 bg-gradient-to-br from-card to-card/30">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2">
                    <Settings2 className="h-5 w-5" />
                    Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Target Length</label>
                    <div className="grid grid-cols-3 gap-1">
                      {[30, 45, 60].map(length => (
                        <Button
                          key={length}
                          variant={targetLength === length ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setTargetLength(length as 30 | 45 | 60)}
                        >
                          {length}s
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm font-medium">Min Score</label>
                      <span className="text-sm text-muted-foreground">{Math.round(filterScore * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="1"
                      step="0.05"
                      value={filterScore}
                      onChange={(e) => setFilterScore(parseFloat(e.target.value))}
                      className="w-full accent-primary"
                    />
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {filteredMoments.map((moment) => (
                  <Card
                    key={moment.id}
                    className={`cursor-pointer transition-all duration-200 border-border/50 ${
                      selectedMoments.has(moment.id) 
                        ? 'ring-2 ring-primary/50 bg-primary/5' 
                        : 'hover:bg-card/80'
                    }`}
                    onClick={() => toggleMomentSelection(moment.id)}
                  >
                    <CardContent className="p-4 space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          {selectedMoments.has(moment.id) ? (
                            <CheckSquare className="h-4 w-4 text-primary" />
                          ) : (
                            <Square className="h-4 w-4 text-muted-foreground" />
                          )}
                          <Badge variant="outline" className={getHookTypeColor(moment.hook_type)}>
                            {moment.hook_type}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 text-primary" />
                          <span className="text-xs font-mono">{Math.round(moment.score * 100)}</span>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-sm font-medium mb-1">
                          {moment.title_options[0]}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {moment.reason}
                        </p>
                      </div>

                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono text-muted-foreground">
                          {formatDuration(moment.start_s)} - {formatDuration(moment.end_s)}
                        </span>
                        <span className="text-muted-foreground">
                          {moment.end_s - moment.start_s}s
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Waveform + Player */}
            <div className="xl:col-span-3 space-y-6">
              {/* Player Controls */}
              <Card className="border-border/50 bg-gradient-to-br from-card to-card/30">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-6">
                    <Button 
                      variant="outline" 
                      size="icon"
                      onClick={() => setIsPlaying(!isPlaying)}
                    >
                      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </Button>
                    
                    <div className="flex-1 text-center">
                      <p className="font-mono text-lg">
                        {formatDuration(currentTime)} / {formatDuration(1847)}
                      </p>
                    </div>

                    <Button variant="outline" size="icon">
                      <Volume2 className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Waveform Placeholder */}
                  <div className="h-20 bg-muted/30 rounded-lg flex items-center justify-center border border-border/50">
                    <p className="text-sm text-muted-foreground">Waveform visualization</p>
                  </div>
                </CardContent>
              </Card>

              {/* Transcript Placeholder */}
              <Card className="border-border/50 bg-gradient-to-br from-card to-card/30">
                <CardHeader>
                  <CardTitle>Transcript</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-48 bg-muted/30 rounded-lg flex items-center justify-center border border-border/50">
                    <p className="text-sm text-muted-foreground">Karaoke transcript view</p>
                  </div>
                </CardContent>
              </Card>

              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-border/50 bg-gradient-to-br from-card to-card/30">
                  <CardContent className="p-6 text-center">
                    <Target className="h-8 w-8 mx-auto mb-3 text-primary" />
                    <p className="text-sm font-medium text-muted-foreground mb-1">Selected</p>
                    <p className="text-2xl font-bold text-primary">{selectedMoments.size}</p>
                  </CardContent>
                </Card>

                <Card className="border-border/50 bg-gradient-to-br from-card to-card/30">
                  <CardContent className="p-6 text-center">
                    <Clock className="h-8 w-8 mx-auto mb-3 text-accent" />
                    <p className="text-sm font-medium text-muted-foreground mb-1">Est. Time</p>
                    <p className="text-2xl font-bold text-accent">{Math.max(1, selectedMoments.size * 2)}min</p>
                  </CardContent>
                </Card>

                <Card className="border-border/50 bg-gradient-to-br from-card to-card/30">
                  <CardContent className="p-6 text-center">
                    <Filter className="h-8 w-8 mx-auto mb-3 text-green-400" />
                    <p className="text-sm font-medium text-muted-foreground mb-1">Avg Score</p>
                    <p className="text-2xl font-bold text-green-400">
                      {selectedMoments.size > 0 
                        ? Math.round(
                            Array.from(selectedMoments)
                              .map(id => filteredMoments.find(m => m.id === id)?.score || 0)
                              .reduce((a, b) => a + b, 0) / selectedMoments.size * 100
                          )
                        : 0
                      }%
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}