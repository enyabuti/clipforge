'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@clipforge/ui'
import { Button } from '@clipforge/ui'
import { Badge } from '@clipforge/ui'
import { sampleData } from '@clipforge/core/src/sample-data'
import { 
  ImageIcon,
  Download,
  Eye,
  Sparkles,
  Type,
  Palette,
  Layers,
  RotateCcw,
  Copy,
  Share2,
  Settings2,
  Wand2,
  Grid3x3,
  Plus,
  Trash2,
  Star,
  Heart,
  MessageCircle,
  TrendingUp,
  Zap,
  Target,
  RefreshCw,
  Image,
  FileImage,
  Camera,
  Crop
} from 'lucide-react'

interface ThumbnailVariant {
  id: string
  clipId: string
  imageUrl: string
  title: string
  style: 'bold' | 'minimal' | 'dramatic' | 'question'
  backgroundColor: string
  textColor: string
  fontSize: 'small' | 'medium' | 'large'
  position: 'top' | 'middle' | 'bottom'
  generatedAt: Date
  performanceScore?: number
  likes?: number
  comments?: number
  clickThroughRate?: number
}

export default function ThumbnailsPage() {
  const [selectedClip, setSelectedClip] = useState(sampleData.clips[0])
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null)
  const [generatingNew, setGeneratingNew] = useState(false)

  // Mock thumbnail variants for the selected clip
  const thumbnailVariants: ThumbnailVariant[] = [
    {
      id: 'thumb_001',
      clipId: selectedClip.id,
      imageUrl: '/thumbnails/lie-about-tech-bold.jpg',
      title: 'The BIGGEST LIE About Breaking Into Tech',
      style: 'bold',
      backgroundColor: '#FF6B35',
      textColor: '#FFFFFF',
      fontSize: 'large',
      position: 'middle',
      generatedAt: new Date(Date.now() - 2 * 60 * 1000),
      performanceScore: 8.7,
      likes: 342,
      comments: 58,
      clickThroughRate: 12.4
    },
    {
      id: 'thumb_002',
      clipId: selectedClip.id,
      imageUrl: '/thumbnails/lie-about-tech-minimal.jpg',
      title: 'You Don\'t Need a CS Degree',
      style: 'minimal',
      backgroundColor: '#2563EB',
      textColor: '#FFFFFF',
      fontSize: 'medium',
      position: 'bottom',
      generatedAt: new Date(Date.now() - 2 * 60 * 1000),
      performanceScore: 7.2,
      likes: 189,
      comments: 31,
      clickThroughRate: 9.8
    },
    {
      id: 'thumb_003',
      clipId: selectedClip.id,
      imageUrl: '/thumbnails/lie-about-tech-dramatic.jpg',
      title: 'This MYTH is Killing Your Tech Dreams',
      style: 'dramatic',
      backgroundColor: '#DC2626',
      textColor: '#FFFF00',
      fontSize: 'large',
      position: 'top',
      generatedAt: new Date(Date.now() - 2 * 60 * 1000),
      performanceScore: 9.1,
      likes: 567,
      comments: 94,
      clickThroughRate: 15.2
    },
    {
      id: 'thumb_004',
      clipId: selectedClip.id,
      imageUrl: '/thumbnails/lie-about-tech-question.jpg',
      title: 'Do You Really Need a Computer Science Degree?',
      style: 'question',
      backgroundColor: '#7C3AED',
      textColor: '#FFFFFF',
      fontSize: 'medium',
      position: 'middle',
      generatedAt: new Date(Date.now() - 2 * 60 * 1000),
      performanceScore: 6.9,
      likes: 156,
      comments: 23,
      clickThroughRate: 8.3
    }
  ]

  const getStyleIcon = (style: string) => {
    switch (style) {
      case 'bold': return <Zap className="h-3 w-3" />
      case 'minimal': return <Layers className="h-3 w-3" />
      case 'dramatic': return <Sparkles className="h-3 w-3" />
      case 'question': return <MessageCircle className="h-3 w-3" />
      default: return <ImageIcon className="h-3 w-3" />
    }
  }

  const getStyleColor = (style: string) => {
    switch (style) {
      case 'bold': return 'text-orange-400 bg-orange-400/10 border-orange-400/20'
      case 'minimal': return 'text-blue-400 bg-blue-400/10 border-blue-400/20'
      case 'dramatic': return 'text-red-400 bg-red-400/10 border-red-400/20'
      case 'question': return 'text-purple-400 bg-purple-400/10 border-purple-400/20'
      default: return 'text-gray-400 bg-gray-400/10 border-gray-400/20'
    }
  }

  const generateNewVariants = () => {
    setGeneratingNew(true)
    setTimeout(() => {
      setGeneratingNew(false)
    }, 3000)
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="border-b border-border/50 bg-card/20 backdrop-blur-xl">
        <div className="p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
                Thumbnails
              </h1>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20">
                <ImageIcon className="h-4 w-4 text-purple-500" />
                <span className="text-xs font-medium text-purple-500">AI Generated</span>
              </div>
            </div>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Create eye-catching thumbnails that maximize click-through rates with AI-powered design variations.
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 lg:p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Clip Selection */}
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Select Clip</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sampleData.clips.map((clip) => (
                <Card 
                  key={clip.id}
                  className={`cursor-pointer transition-all duration-200 border-border/50 ${
                    selectedClip.id === clip.id ? 'ring-2 ring-primary/50 bg-primary/5' : 'hover:bg-card/80'
                  }`}
                  onClick={() => setSelectedClip(clip)}
                >
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="w-16 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center border border-border/50">
                      <FileImage className="h-6 w-6 text-foreground" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-sm">{clip.title}</h3>
                      <p className="text-xs text-muted-foreground">
                        {clip.format} • {clip.length}s • Score: {Math.round(clip.score * 100)}%
                      </p>
                    </div>
                    {clip.metadata?.views && (
                      <div className="text-right">
                        <p className="text-sm font-medium">{clip.metadata.views.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">views</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
            
            {/* Thumbnail Variants */}
            <div className="xl:col-span-3 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">Generated Variants</h2>
                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    onClick={generateNewVariants}
                    disabled={generatingNew}
                    className="gap-2"
                  >
                    {generatingNew ? (
                      <RefreshCw className="h-4 w-4 animate-spin" />
                    ) : (
                      <Wand2 className="h-4 w-4" />
                    )}
                    {generatingNew ? 'Generating...' : 'Generate New'}
                  </Button>
                  <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Custom Upload
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {thumbnailVariants.map((variant) => (
                  <Card 
                    key={variant.id}
                    className={`group cursor-pointer transition-all duration-200 border-border/50 hover:shadow-xl ${
                      selectedVariant === variant.id ? 'ring-2 ring-primary/50' : ''
                    }`}
                    onClick={() => setSelectedVariant(variant.id)}
                  >
                    <CardContent className="p-0">
                      {/* Thumbnail Preview */}
                      <div className="aspect-video bg-muted rounded-t-lg relative overflow-hidden">
                        <div 
                          className="w-full h-full flex items-center justify-center p-4 text-center"
                          style={{ backgroundColor: variant.backgroundColor }}
                        >
                          <h3 
                            className="font-bold leading-tight"
                            style={{ 
                              color: variant.textColor,
                              fontSize: variant.fontSize === 'large' ? '1.25rem' : variant.fontSize === 'medium' ? '1rem' : '0.875rem'
                            }}
                          >
                            {variant.title}
                          </h3>
                        </div>
                        
                        {/* Performance Badge */}
                        {variant.performanceScore && (
                          <div className="absolute top-2 right-2">
                            <Badge 
                              variant={variant.performanceScore >= 8 ? 'success' : variant.performanceScore >= 6 ? 'warning' : 'destructive'}
                              className="gap-1 text-xs"
                            >
                              <Target className="h-3 w-3" />
                              {variant.performanceScore}/10
                            </Badge>
                          </div>
                        )}

                        {/* Hover Actions */}
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                          <Button size="sm" variant="secondary">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="secondary">
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="secondary">
                            <Copy className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      {/* Variant Info */}
                      <div className="p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <Badge variant="outline" className={`gap-1 ${getStyleColor(variant.style)}`}>
                            {getStyleIcon(variant.style)}
                            {variant.style}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {Math.floor((Date.now() - variant.generatedAt.getTime()) / (1000 * 60))}m ago
                          </span>
                        </div>

                        {/* Performance Metrics */}
                        {variant.clickThroughRate && (
                          <div className="grid grid-cols-3 gap-3 text-center">
                            <div>
                              <div className="flex items-center justify-center gap-1">
                                <Heart className="h-3 w-3 text-red-400" />
                                <span className="text-sm font-medium">{variant.likes}</span>
                              </div>
                              <p className="text-xs text-muted-foreground">likes</p>
                            </div>
                            <div>
                              <div className="flex items-center justify-center gap-1">
                                <MessageCircle className="h-3 w-3 text-blue-400" />
                                <span className="text-sm font-medium">{variant.comments}</span>
                              </div>
                              <p className="text-xs text-muted-foreground">comments</p>
                            </div>
                            <div>
                              <div className="flex items-center justify-center gap-1">
                                <TrendingUp className="h-3 w-3 text-green-400" />
                                <span className="text-sm font-medium">{variant.clickThroughRate}%</span>
                              </div>
                              <p className="text-xs text-muted-foreground">CTR</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Thumbnail Editor */}
            <div className="space-y-6">
              <Card className="border-border/50 bg-gradient-to-br from-card to-card/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings2 className="h-5 w-5" />
                    Customize
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  
                  {/* Style Templates */}
                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">Style</label>
                    <div className="grid grid-cols-2 gap-2">
                      {['bold', 'minimal', 'dramatic', 'question'].map((style) => (
                        <Button
                          key={style}
                          variant="outline"
                          size="sm"
                          className={`gap-1 justify-start ${getStyleColor(style)}`}
                        >
                          {getStyleIcon(style)}
                          {style}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Text Settings */}
                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">Title Text</label>
                    <textarea 
                      className="w-full px-3 py-2 bg-background border border-border rounded-lg focus-ring resize-none"
                      rows={3}
                      placeholder="Enter your thumbnail title..."
                      defaultValue={selectedClip.title}
                    />
                  </div>

                  {/* Font Size */}
                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">Font Size</label>
                    <div className="grid grid-cols-3 gap-1">
                      {['small', 'medium', 'large'].map((size) => (
                        <Button
                          key={size}
                          variant="outline"
                          size="sm"
                        >
                          {size}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Color Picker */}
                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">Background</label>
                    <div className="flex gap-2">
                      {['#FF6B35', '#2563EB', '#DC2626', '#7C3AED', '#059669'].map((color) => (
                        <div
                          key={color}
                          className="w-8 h-8 rounded-lg border-2 border-border cursor-pointer hover:scale-110 transition-transform"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Position */}
                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">Text Position</label>
                    <div className="grid grid-cols-3 gap-1">
                      {['top', 'middle', 'bottom'].map((position) => (
                        <Button
                          key={position}
                          variant="outline"
                          size="sm"
                        >
                          {position}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 space-y-2">
                    <Button className="w-full gap-2">
                      <Wand2 className="h-4 w-4" />
                      Generate Preview
                    </Button>
                    <Button variant="outline" className="w-full gap-2">
                      <Download className="h-4 w-4" />
                      Download All
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* A/B Testing */}
              <Card className="border-border/50 bg-gradient-to-br from-card to-card/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    A/B Testing
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Test multiple variants to optimize engagement
                  </p>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Best Performer</span>
                      <span className="font-medium">Dramatic Style</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>CTR Improvement</span>
                      <span className="font-medium text-green-400">+23%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Confidence</span>
                      <span className="font-medium">95%</span>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full gap-2">
                    <Share2 className="h-4 w-4" />
                    Run A/B Test
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}