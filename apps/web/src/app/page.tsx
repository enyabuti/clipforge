'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Card, CardContent } from '@clipforge/ui'
import { Button } from '@clipforge/ui'
import { Badge } from '@clipforge/ui'
import { Progress } from '@clipforge/ui'
import { CardSkeleton } from '@clipforge/ui'
import { sampleData } from '@clipforge/core/src/sample-data'
import { 
  Play, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  TrendingUp, 
  Target, 
  Timer,
  Plus,
  Upload,
  Video,
  Eye,
  Zap,
  BarChart3,
  Activity,
  Sparkles,
  ArrowUpRight,
  Users,
  Calendar,
  Cpu,
  Brain,
  Download,
  Youtube
} from 'lucide-react'

// Use real sample data from our YouTube career advice stream
const todayKPIs = sampleData.kpis[0]
const recentJob = sampleData.jobs[0]

// Create recent projects from our real sample data
const recentProjects = [
  {
    id: sampleData.video.id,
    title: sampleData.video.title,
    duration: sampleData.video.duration,
    clips_generated: sampleData.clips.length,
    status: 'completed' as const,
    performance: { 
      views: sampleData.clips.reduce((sum, clip) => sum + (clip.metadata?.views || 0), 0),
      engagement: sampleData.clips.reduce((sum, clip) => sum + (clip.metadata?.engagement_rate || 0), 0) / sampleData.clips.length
    },
    created_at: sampleData.video.uploadedAt,
    url: sampleData.video.url
  },
  {
    id: '2', 
    title: 'Tech Interview Deep Dive - System Design & Coding',
    duration: 2850,
    clips_generated: 8,
    status: 'needs_review' as const,
    performance: { views: 8200, engagement: 0.092 },
    created_at: new Date('2024-12-14T14:20:00Z'),
  },
  {
    id: '3',
    title: 'Resume Review Session - Landing Your Dream Job',
    duration: 3600,
    clips_generated: 6,
    status: 'processing' as const,
    performance: { views: 0, engagement: 0 },
    created_at: new Date('2024-12-14T09:15:00Z'),
  },
]

const mockRenderQueue = [
  { id: '1', title: 'LinkedIn Profile Optimization', status: 'rendering' as const, progress: 78, eta: '2 min' },
  { id: '2', title: 'Career Change Strategy', status: 'queued' as const, progress: 0, eta: '5 min' },
  { id: '3', title: 'Remote Work Best Practices', status: 'queued' as const, progress: 0, eta: '8 min' },
]

export default function Dashboard() {
  const [isLoading, setIsLoading] = useState(true)
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200)
    const clockTimer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => {
      clearTimeout(timer)
      clearInterval(clockTimer)
    }
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen p-6 lg:p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex justify-between items-center">
            <div className="space-y-3">
              <div className="h-10 w-64 bg-muted/30 rounded-lg animate-shimmer" />
              <div className="h-5 w-80 bg-muted/20 rounded animate-shimmer" />
            </div>
            <div className="h-12 w-40 bg-muted/30 rounded-xl animate-shimmer" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <CardSkeleton key={i} className="h-32" />
            ))}
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <CardSkeleton className="lg:col-span-2 h-96" />
            <CardSkeleton className="h-96" />
          </div>
        </div>
      </div>
    )
  }

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const hours = Math.floor(mins / 60)
    if (hours > 0) {
      return `${hours}h ${mins % 60}m`
    }
    return `${mins}m ${seconds % 60}s`
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge variant="success" className="gap-1"><CheckCircle className="h-3 w-3" />Live</Badge>
      case 'needs_review':
        return <Badge variant="warning" className="gap-1"><Eye className="h-3 w-3" />Review</Badge>
      case 'processing':
        return <Badge variant="glow" className="gap-1"><Activity className="h-3 w-3 animate-pulse" />Processing</Badge>
      case 'rendering':
        return <Badge variant="info" className="gap-1"><Cpu className="h-3 w-3 animate-spin" />Rendering</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <div className="min-h-screen">
      {/* Header Section */}
      <div className="border-b border-border/50 bg-card/20 backdrop-blur-xl">
        <div className="p-6 lg:p-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
                  Dashboard
                </h1>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-xs font-medium text-primary">Live</span>
                </div>
              </div>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Welcome back! Your AI-powered video repurposing studio is running smoothly.
              </p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>{currentTime.toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{currentTime.toLocaleTimeString()}</span>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/upload">
                <Button size="lg" className="gap-2 bg-gradient-to-r from-primary to-accent hover:from-primary/80 hover:to-accent/80 shadow-lg">
                  <Upload className="h-5 w-5" />
                  New Project
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="gap-2 border-border/50 hover:border-primary/30">
                <BarChart3 className="h-5 w-5" />
                Analytics
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 lg:p-8 space-y-8">
        {/* Enhanced KPI Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Clips Today */}
          <Card className="group relative overflow-hidden border-border/50 bg-gradient-to-br from-card to-card/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <CardContent className="p-6 relative">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 rounded-xl bg-primary/10 border border-primary/20">
                  <Video className="h-6 w-6 text-primary" />
                </div>
                <Badge variant="success" className="gap-1">
                  <TrendingUp className="h-3 w-3" />
                  +18%
                </Badge>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Clips Generated</p>
                <div className="flex items-end gap-2">
                  <p className="text-3xl font-bold text-foreground">{todayKPIs.clipsGenerated}</p>
                  <p className="text-sm text-muted-foreground mb-1">today</p>
                </div>
                <p className="text-xs text-green-400">{(todayKPIs.clipsGenerated * 30).toLocaleString()} this month</p>
              </div>
            </CardContent>
          </Card>

          {/* Watch Time */}
          <Card className="group relative overflow-hidden border-border/50 bg-gradient-to-br from-card to-card/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]">
            <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <CardContent className="p-6 relative">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 rounded-xl bg-accent/10 border border-accent/20">
                  <Eye className="h-6 w-6 text-accent" />
                </div>
                <Badge variant="info" className="gap-1">
                  <Target className="h-3 w-3" />
                  Above Target
                </Badge>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Avg Watch Time</p>
                <div className="flex items-end gap-2">
                  <p className="text-3xl font-bold text-foreground">{Math.round(todayKPIs.totalWatchTime / 60)}m</p>
                  <p className="text-sm text-muted-foreground mb-1">total watch</p>
                </div>
                <div className="w-full bg-muted/30 rounded-full h-1">
                  <div className="bg-accent h-1 rounded-full" style={{ width: `${Math.min(100, (todayKPIs.totalWatchTime / 3600) * 100)}%` }} />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* AI Performance */}
          <Card className="group relative overflow-hidden border-border/50 bg-gradient-to-br from-card to-card/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]">
            <div className="absolute inset-0 bg-gradient-to-r from-electric-violet-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <CardContent className="p-6 relative">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 rounded-xl bg-electric-violet-500/10 border border-electric-violet-500/20">
                  <Brain className="h-6 w-6 text-electric-violet-500" />
                </div>
                <Badge variant="glow" className="gap-1">
                  <Sparkles className="h-3 w-3 animate-pulse" />
                  AI
                </Badge>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">AI Accuracy</p>
                <div className="flex items-end gap-2">
                  <p className="text-3xl font-bold text-foreground">{Math.round(todayKPIs.avgAiAccuracy * 100)}%</p>
                  <p className="text-sm text-muted-foreground mb-1">precision</p>
                </div>
                <p className="text-xs text-electric-violet-400">{(todayKPIs.clipsGenerated * 8).toFixed(1)} clips/hour</p>
              </div>
            </CardContent>
          </Card>

          {/* Render Queue */}
          <Card className="group relative overflow-hidden border-border/50 bg-gradient-to-br from-card to-card/50 hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]">
            <div className="absolute inset-0 bg-gradient-to-r from-cyber-yellow-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <CardContent className="p-6 relative">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 rounded-xl bg-cyber-yellow-500/10 border border-cyber-yellow-500/20">
                  <Cpu className="h-6 w-6 text-cyber-yellow-500" />
                </div>
                {recentJob.progress < 100 && (
                  <Badge variant="warning" className="gap-1">
                    <Activity className="h-3 w-3 animate-pulse" />
                    Active
                  </Badge>
                )}
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Render Queue</p>
                <div className="flex items-end gap-2">
                  <p className="text-3xl font-bold text-foreground">{recentJob.progress < 100 ? 1 : 0}</p>
                  <p className="text-sm text-muted-foreground mb-1">jobs</p>
                </div>
                <p className="text-xs text-cyber-yellow-400">~{todayKPIs.clipsGenerated * 2} min total</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
          {/* Recent Projects */}
          <div className="xl:col-span-3 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Recent Projects</h2>
                <p className="text-sm text-muted-foreground">Your latest video repurposing jobs</p>
              </div>
              <Button variant="ghost" size="sm" className="gap-1">
                View All
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              {recentProjects.map((project, index) => (
                <Card key={project.id} className="group border-border/50 bg-gradient-to-r from-card to-card/50 hover:shadow-xl transition-all duration-300 hover:scale-[1.01]">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="w-16 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center border border-border/50">
                          {project.url ? <Youtube className="h-6 w-6 text-red-500" /> : <Play className="h-6 w-6 text-foreground" />}
                        </div>
                        
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                              {project.title}
                            </h3>
                            {getStatusBadge(project.status)}
                          </div>
                          
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {formatDuration(project.duration)}
                            </span>
                            <span className="flex items-center gap-1">
                              <Video className="h-4 w-4" />
                              {project.clips_generated} clips
                            </span>
                            {project.performance.views > 0 && (
                              <>
                                <span className="flex items-center gap-1">
                                  <Eye className="h-4 w-4" />
                                  {project.performance.views.toLocaleString()} views
                                </span>
                                <span className="flex items-center gap-1">
                                  <TrendingUp className="h-4 w-4" />
                                  {(project.performance.engagement * 100).toFixed(1)}%
                                </span>
                              </>
                            )}
                          </div>
                          
                          {project.status === 'processing' && (
                            <div className="mt-3">
                              <Progress value={65} variant="glow" className="h-1" />
                              <p className="text-xs text-muted-foreground mt-1">Processing highlights...</p>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <ArrowUpRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="xl:col-span-2 space-y-6">
            {/* Render Queue */}
            <Card className="border-border/50 bg-gradient-to-br from-card to-card/30">
              <div className="p-6 border-b border-border/50">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-foreground">Render Queue</h3>
                  <Badge variant="outline" className="text-xs">
                    {mockRenderQueue.length} jobs
                  </Badge>
                </div>
              </div>
              <div className="p-6 space-y-4">
                {mockRenderQueue.map((item, index) => (
                  <div key={item.id} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{item.title}</p>
                        <div className="flex items-center gap-2 mt-1">
                          {getStatusBadge(item.status)}
                          <span className="text-xs text-muted-foreground">ETA: {item.eta}</span>
                        </div>
                      </div>
                    </div>
                    
                    {item.status === 'rendering' && (
                      <div className="space-y-2">
                        <Progress value={item.progress} variant="glow" className="h-1.5" />
                        <p className="text-xs text-muted-foreground">
                          {item.progress}% complete • Generating 9:16 clips
                        </p>
                      </div>
                    )}
                  </div>
                ))}
                
                {mockRenderQueue.length === 0 && (
                  <div className="text-center py-8">
                    <Cpu className="h-12 w-12 mx-auto mb-3 text-muted-foreground/50" />
                    <p className="text-sm text-muted-foreground">No active renders</p>
                  </div>
                )}
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="border-border/50 bg-gradient-to-br from-card to-card/30">
              <div className="p-6 border-b border-border/50">
                <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
              </div>
              <div className="p-6 space-y-3">
                <Link href="/upload">
                  <Button variant="ghost" size="lg" className="w-full justify-start gap-3 h-14 hover:bg-primary/5 hover:border-primary/20 border border-transparent transition-all">
                    <Upload className="h-5 w-5 text-primary" />
                    <div className="text-left">
                      <div className="font-medium">Upload Video</div>
                      <div className="text-xs text-muted-foreground">From file or YouTube URL</div>
                    </div>
                  </Button>
                </Link>
                
                <Link href="/review">
                  <Button variant="ghost" size="lg" className="w-full justify-start gap-3 h-14 hover:bg-accent/5 hover:border-accent/20 border border-transparent transition-all">
                    <CheckCircle className="h-5 w-5 text-accent" />
                    <div className="text-left">
                      <div className="font-medium">Review Clips</div>
                      <div className="text-xs text-muted-foreground">5 clips need approval</div>
                    </div>
                  </Button>
                </Link>
                
                <Button variant="ghost" size="lg" className="w-full justify-start gap-3 h-14 hover:bg-electric-violet-500/5 hover:border-electric-violet-500/20 border border-transparent transition-all">
                  <Download className="h-5 w-5 text-electric-violet-500" />
                  <div className="text-left">
                    <div className="font-medium">Export Data</div>
                    <div className="text-xs text-muted-foreground">Download performance reports</div>
                  </div>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}