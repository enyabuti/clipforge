'use client'

import { useState, useCallback } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@clipforge/ui'
import { Button } from '@clipforge/ui'
import { Badge } from '@clipforge/ui'
import { Progress } from '@clipforge/ui'
import { 
  Upload, 
  Youtube, 
  File, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Link2,
  Info,
  ArrowRight
} from 'lucide-react'
import { useDropzone } from 'react-dropzone'

interface VideoMetadata {
  title: string
  duration: number
  thumbnail: string
  chapters: Array<{
    title: string
    start: number
  }>
  description: string
}

export default function UploadPage() {
  const [uploadMethod, setUploadMethod] = useState<'url' | 'file' | null>(null)
  const [youtubeUrl, setYoutubeUrl] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [videoMeta, setVideoMeta] = useState<VideoMetadata | null>(null)
  const [transcriptStatus, setTranscriptStatus] = useState<'pending' | 'processing' | 'completed' | 'error'>('pending')

  // Mock video metadata for demo
  const mockVideoMeta: VideoMetadata = {
    title: 'How to Negotiate Your Salary Like a Pro - Tech Career Tips',
    duration: 1847, // ~30 minutes
    thumbnail: '/api/placeholder/480/270',
    chapters: [
      { title: 'Introduction - Why Salary Negotiation Matters', start: 0 },
      { title: 'Research Phase - Know Your Worth', start: 345 },
      { title: 'The Ask - Timing and Approach', start: 789 },
      { title: 'Common Mistakes to Avoid', start: 1203 },
      { title: 'Advanced Negotiation Tactics', start: 1456 },
      { title: 'Next Steps and Follow-up', start: 1678 },
    ],
    description: 'Learn the essential strategies for negotiating your salary in the tech industry. This comprehensive guide covers research tactics, timing, common pitfalls, and advanced techniques used by successful professionals.'
  }

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (file) {
      setUploadMethod('file')
      simulateUpload()
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'video/*': ['.mp4', '.mov', '.avi', '.mkv', '.webm']
    },
    maxFiles: 1,
    maxSize: 2 * 1024 * 1024 * 1024, // 2GB
  })

  const simulateUpload = () => {
    setIsProcessing(true)
    setProgress(0)
    
    // Simulate upload progress
    const uploadInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(uploadInterval)
          setTranscriptStatus('processing')
          setTimeout(() => {
            setVideoMeta(mockVideoMeta)
            setTranscriptStatus('completed')
            setIsProcessing(false)
          }, 3000)
          return 100
        }
        return prev + Math.random() * 15
      })
    }, 500)
  }

  const handleYoutubeSubmit = () => {
    if (!youtubeUrl) return
    
    setUploadMethod('url')
    setIsProcessing(true)
    setTranscriptStatus('processing')
    
    // Simulate fetching from YouTube
    setTimeout(() => {
      setVideoMeta(mockVideoMeta)
      setTranscriptStatus('completed')
      setIsProcessing(false)
    }, 2000)
  }

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const hours = Math.floor(mins / 60)
    if (hours > 0) {
      return `${hours}:${(mins % 60).toString().padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`
    }
    return `${mins}:${(seconds % 60).toString().padStart(2, '0')}`
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge variant="success" className="gap-1"><CheckCircle className="h-3 w-3" />Ready</Badge>
      case 'processing':
        return <Badge variant="glow" className="gap-1"><Clock className="h-3 w-3" />Processing</Badge>
      case 'error':
        return <Badge variant="destructive" className="gap-1"><AlertCircle className="h-3 w-3" />Error</Badge>
      default:
        return <Badge variant="outline">Pending</Badge>
    }
  }

  return (
    <div className="min-h-screen">
      {/* Enhanced Header */}
      <div className="border-b border-border/50 bg-card/20 backdrop-blur-xl">
        <div className="p-6 lg:p-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
                Upload & Ingest
              </h1>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20">
                <Upload className="h-4 w-4 text-accent" />
                <span className="text-xs font-medium text-accent">Ready</span>
              </div>
            </div>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Transform your long-form content into viral clips. Upload directly or paste a YouTube URL for instant processing.
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 lg:p-8">
        <div className="max-w-6xl mx-auto space-y-8">

          {!videoMeta && !isProcessing && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* YouTube URL Upload */}
              <Card variant="glass" hover>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Youtube className="h-5 w-5 text-red-500" />
                    YouTube URL
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <input
                      type="url"
                      placeholder="https://youtube.com/watch?v=..."
                      value={youtubeUrl}
                      onChange={(e) => setYoutubeUrl(e.target.value)}
                      className="w-full px-3 py-2 bg-background border border-border rounded-lg focus-ring"
                    />
                    <p className="text-xs text-muted-foreground">
                      Supports YouTube videos, shorts, and unlisted content
                    </p>
                  </div>
                  
                  <Button 
                    onClick={handleYoutubeSubmit}
                    disabled={!youtubeUrl || isProcessing}
                    className="w-full gap-2"
                  >
                    <Link2 className="h-4 w-4" />
                    Fetch from YouTube
                  </Button>

                  <div className="flex items-start gap-2 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                    <Info className="h-4 w-4 text-blue-400 mt-0.5 flex-shrink-0" />
                    <div className="text-xs text-blue-300">
                      <p className="font-medium mb-1">Pro tip:</p>
                      <p>We'll automatically extract chapters, transcript, and metadata for faster processing.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* File Upload */}
              <Card variant="glass" hover>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <File className="h-5 w-5" />
                    File Upload
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div
                    {...getRootProps()}
                    className={`
                      border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors
                      ${isDragActive 
                        ? 'border-primary bg-primary/5' 
                        : 'border-border hover:border-primary/50 hover:bg-muted/20'
                      }
                    `}
                  >
                    <input {...getInputProps()} />
                    <Upload className="h-8 w-8 mx-auto mb-4 text-muted-foreground" />
                    
                    {isDragActive ? (
                      <div>
                        <p className="font-medium text-primary">Drop your video here</p>
                        <p className="text-xs text-muted-foreground mt-1">Release to upload</p>
                      </div>
                    ) : (
                      <div>
                        <p className="font-medium">Drag & drop your video</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          or click to browse files
                        </p>
                        <p className="text-xs text-muted-foreground mt-2">
                          Supports MP4, MOV, AVI, MKV, WebM (max 2GB)
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex items-start gap-2 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg mt-4">
                    <AlertCircle className="h-4 w-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                    <div className="text-xs text-yellow-300">
                      <p className="font-medium mb-1">File uploads:</p>
                      <p>May take longer to process as we need to generate transcripts from scratch.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Processing State */}
          {isProcessing && !videoMeta && (
            <Card variant="glass">
              <CardContent className="p-8 text-center space-y-6">
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                  <Clock className="h-8 w-8 text-primary animate-pulse" />
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-2">Processing Your Video</h3>
                  <p className="text-muted-foreground">
                    {uploadMethod === 'file' 
                      ? 'Uploading and extracting metadata...' 
                      : 'Fetching transcript and chapters from YouTube...'
                    }
                  </p>
                </div>

                {uploadMethod === 'file' && (
                  <div className="max-w-sm mx-auto space-y-2">
                    <Progress value={progress} variant="glow" />
                    <p className="text-sm text-muted-foreground">
                      {Math.round(progress)}% uploaded
                    </p>
                  </div>
                )}

                <div className="text-xs text-muted-foreground">
                  This usually takes 30-60 seconds depending on video length
                </div>
              </CardContent>
            </Card>
          )}

          {/* Video Metadata Display */}
          {videoMeta && (
            <div className="space-y-6">
              <Card variant="glass">
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Thumbnail */}
                    <div className="space-y-4">
                      <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                        <img 
                          src={videoMeta.thumbnail} 
                          alt={videoMeta.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-medium">Duration: {formatDuration(videoMeta.duration)}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          ~{Math.ceil(videoMeta.duration / 3600 * 15)} clips estimated
                        </p>
                      </div>
                    </div>

                    {/* Metadata */}
                    <div className="lg:col-span-2 space-y-4">
                      <div>
                        <h2 className="text-xl font-semibold mb-2">{videoMeta.title}</h2>
                        <p className="text-sm text-muted-foreground line-clamp-3">
                          {videoMeta.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">Transcript Status:</span>
                        {getStatusBadge(transcriptStatus)}
                      </div>

                      {transcriptStatus === 'completed' && (
                        <div className="flex items-center gap-2 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                          <CheckCircle className="h-4 w-4 text-green-400" />
                          <span className="text-sm text-green-300">
                            High-quality transcript detected (94% confidence)
                          </span>
                        </div>
                      )}

                      <Button className="gap-2" disabled={transcriptStatus !== 'completed'}>
                        <ArrowRight className="h-4 w-4" />
                        Analyze Highlights
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Chapters */}
              {videoMeta.chapters.length > 0 && (
                <Card variant="glass">
                  <CardHeader>
                    <CardTitle>Detected Chapters ({videoMeta.chapters.length})</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {videoMeta.chapters.map((chapter, index) => (
                        <div key={index} className="flex items-center space-x-4 p-3 rounded-lg bg-muted/30">
                          <div className="text-sm font-mono text-muted-foreground min-w-16">
                            {formatDuration(chapter.start)}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium">{chapter.title}</p>
                          </div>
                          <Button variant="ghost" size="sm">
                            Preview
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}