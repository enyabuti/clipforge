'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@clipforge/ui'
import { Button } from '@clipforge/ui'
import { Badge } from '@clipforge/ui'
import { Progress } from '@clipforge/ui'
import { sampleData } from '@clipforge/core/src/sample-data'
import { 
  Play,
  Pause,
  Download,
  Eye,
  Clock,
  Cpu,
  CheckCircle,
  AlertCircle,
  RotateCcw,
  Settings2,
  Filter,
  Search,
  MoreVertical,
  FileVideo,
  Zap,
  Activity,
  Timer,
  Target,
  TrendingUp,
  Archive,
  Trash2
} from 'lucide-react'

interface RenderJob {
  id: string
  clipTitle: string
  format: '9:16' | '1:1' | '16:9'
  status: 'queued' | 'rendering' | 'completed' | 'failed' | 'cancelled'
  progress: number
  startedAt?: Date
  completedAt?: Date
  estimatedTime?: string
  actualTime?: string
  outputFile?: string
  fileSize?: string
  resolution: string
  errorMessage?: string
}

export default function RendersPage() {
  const [activeJobs, setActiveJobs] = useState<RenderJob[]>([
    {
      id: 'render_001',
      clipTitle: 'The Biggest Lie About Breaking into Tech',
      format: '9:16',
      status: 'rendering',
      progress: 78,
      startedAt: new Date(Date.now() - 3 * 60 * 1000), // 3 min ago
      estimatedTime: '1m 30s',
      resolution: '1080x1920'
    },
    {
      id: 'render_002',
      clipTitle: 'How I Increased My Offer by $25K',
      format: '1:1',
      status: 'queued',
      progress: 0,
      estimatedTime: '2m 45s',
      resolution: '1080x1080'
    },
    {
      id: 'render_003',
      clipTitle: 'Interview Question That Scares Everyone',
      format: '9:16',
      status: 'queued',
      progress: 0,
      estimatedTime: '2m 15s',
      resolution: '1080x1920'
    }
  ])

  const [completedJobs] = useState<RenderJob[]>([
    {
      id: 'render_c001',
      clipTitle: 'The Biggest Lie About Breaking into Tech',
      format: '9:16',
      status: 'completed',
      progress: 100,
      startedAt: new Date(Date.now() - 25 * 60 * 1000),
      completedAt: new Date(Date.now() - 20 * 60 * 1000),
      estimatedTime: '3m 12s',
      actualTime: '5m 0s',
      outputFile: '/renders/biggest-lie-tech-9x16.mp4',
      fileSize: '45MB',
      resolution: '1080x1920'
    },
    {
      id: 'render_c002',
      clipTitle: 'Networking Approach That Gets Replies',
      format: '1:1',
      status: 'completed',
      progress: 100,
      startedAt: new Date(Date.now() - 45 * 60 * 1000),
      completedAt: new Date(Date.now() - 38 * 60 * 1000),
      estimatedTime: '2m 30s',
      actualTime: '7m 0s',
      outputFile: '/renders/networking-approach-1x1.mp4',
      fileSize: '38MB',
      resolution: '1080x1080'
    }
  ])

  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [currentTime, setCurrentTime] = useState(new Date())

  // Update time every second for real-time progress tracking
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'rendering':
        return <Activity className="h-4 w-4 animate-pulse text-blue-400" />
      case 'queued':
        return <Clock className="h-4 w-4 text-yellow-400" />
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-400" />
      case 'failed':
        return <AlertCircle className="h-4 w-4 text-red-400" />
      case 'cancelled':
        return <RotateCcw className="h-4 w-4 text-gray-400" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'rendering':
        return <Badge variant="info" className="gap-1">{getStatusIcon(status)}Rendering</Badge>
      case 'queued':
        return <Badge variant="warning" className="gap-1">{getStatusIcon(status)}Queued</Badge>
      case 'completed':
        return <Badge variant="success" className="gap-1">{getStatusIcon(status)}Completed</Badge>
      case 'failed':
        return <Badge variant="destructive" className="gap-1">{getStatusIcon(status)}Failed</Badge>
      case 'cancelled':
        return <Badge variant="outline" className="gap-1">{getStatusIcon(status)}Cancelled</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const formatDuration = (ms: number) => {
    const seconds = Math.floor(ms / 1000)
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}m ${remainingSeconds}s`
  }

  const getElapsedTime = (startTime: Date) => {
    const elapsed = currentTime.getTime() - startTime.getTime()
    return formatDuration(elapsed)
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="border-b border-border/50 bg-card/20 backdrop-blur-xl">
        <div className="p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
                Render Queue
              </h1>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-xs font-medium text-blue-500">Processing</span>
              </div>
            </div>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Monitor clip rendering progress and manage your video output queue in real-time.
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 lg:p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="border-border/50 bg-gradient-to-br from-card to-card/30">
              <CardContent className="p-6 text-center">
                <Cpu className="h-8 w-8 mx-auto mb-3 text-blue-400" />
                <p className="text-sm font-medium text-muted-foreground mb-1">Active</p>
                <p className="text-2xl font-bold text-blue-400">{activeJobs.filter(j => j.status === 'rendering').length}</p>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-gradient-to-br from-card to-card/30">
              <CardContent className="p-6 text-center">
                <Clock className="h-8 w-8 mx-auto mb-3 text-yellow-400" />
                <p className="text-sm font-medium text-muted-foreground mb-1">Queued</p>
                <p className="text-2xl font-bold text-yellow-400">{activeJobs.filter(j => j.status === 'queued').length}</p>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-gradient-to-br from-card to-card/30">
              <CardContent className="p-6 text-center">
                <CheckCircle className="h-8 w-8 mx-auto mb-3 text-green-400" />
                <p className="text-sm font-medium text-muted-foreground mb-1">Completed</p>
                <p className="text-2xl font-bold text-green-400">{completedJobs.length}</p>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-gradient-to-br from-card to-card/30">
              <CardContent className="p-6 text-center">
                <Timer className="h-8 w-8 mx-auto mb-3 text-purple-400" />
                <p className="text-sm font-medium text-muted-foreground mb-1">Avg Time</p>
                <p className="text-2xl font-bold text-purple-400">4.5m</p>
              </CardContent>
            </Card>
          </div>

          {/* Active Renders */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">Active Renders</h2>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" className="gap-2">
                  <Filter className="h-4 w-4" />
                  Filter
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <Settings2 className="h-4 w-4" />
                  Settings
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              {activeJobs.map((job) => (
                <Card key={job.id} className="border-border/50 bg-gradient-to-r from-card to-card/30">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="w-16 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center border border-border/50">
                          <FileVideo className="h-6 w-6 text-foreground" />
                        </div>
                        
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-3">
                            <h3 className="font-semibold text-foreground">{job.clipTitle}</h3>
                            {getStatusBadge(job.status)}
                            <Badge variant="outline" className="text-xs">
                              {job.format}
                            </Badge>
                          </div>
                          
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{job.resolution}</span>
                            {job.startedAt && (
                              <span className="flex items-center gap-1">
                                <Timer className="h-3 w-3" />
                                {getElapsedTime(job.startedAt)} elapsed
                              </span>
                            )}
                            <span className="flex items-center gap-1">
                              <Target className="h-3 w-3" />
                              ETA: {job.estimatedTime}
                            </span>
                          </div>
                          
                          {job.status === 'rendering' && (
                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-sm">
                                <span>Progress</span>
                                <span className="font-mono">{job.progress}%</span>
                              </div>
                              <Progress value={job.progress} variant="glow" className="h-2" />
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {job.status === 'rendering' && (
                          <Button variant="outline" size="sm">
                            <Pause className="h-4 w-4" />
                          </Button>
                        )}
                        <Button variant="outline" size="sm">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Completed Renders */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">Recent Completions</h2>
              <Button variant="outline" size="sm" className="gap-2">
                <Archive className="h-4 w-4" />
                View All
              </Button>
            </div>

            <div className="space-y-4">
              {completedJobs.map((job) => (
                <Card key={job.id} className="border-border/50 bg-gradient-to-r from-card to-card/30">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="w-16 h-12 bg-gradient-to-br from-green-500/20 to-green-400/20 rounded-lg flex items-center justify-center border border-green-500/30">
                          <CheckCircle className="h-6 w-6 text-green-400" />
                        </div>
                        
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-3">
                            <h3 className="font-semibold text-foreground">{job.clipTitle}</h3>
                            {getStatusBadge(job.status)}
                            <Badge variant="outline" className="text-xs">
                              {job.format}
                            </Badge>
                          </div>
                          
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{job.resolution}</span>
                            <span>{job.fileSize}</span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              Rendered in {job.actualTime}
                            </span>
                            {job.completedAt && (
                              <span>
                                {formatDuration(currentTime.getTime() - job.completedAt.getTime())} ago
                              </span>
                            )}
                          </div>
                          
                          <div className="w-full bg-green-500/20 rounded-full h-1">
                            <div className="bg-green-500 h-1 rounded-full w-full" />
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" className="gap-2">
                          <Eye className="h-4 w-4" />
                          Preview
                        </Button>
                        <Button variant="outline" size="sm" className="gap-2">
                          <Download className="h-4 w-4" />
                          Download
                        </Button>
                        <Button variant="outline" size="sm">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* System Performance */}
          <Card className="border-border/50 bg-gradient-to-br from-card to-card/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                System Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400 mb-1">94%</div>
                  <div className="text-sm text-muted-foreground">GPU Utilization</div>
                  <Progress value={94} variant="glow" className="h-1 mt-2" />
                </div>
                
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400 mb-1">2.4x</div>
                  <div className="text-sm text-muted-foreground">Render Speed</div>
                  <Progress value={85} variant="glow" className="h-1 mt-2" />
                </div>
                
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400 mb-1">12GB</div>
                  <div className="text-sm text-muted-foreground">Memory Usage</div>
                  <Progress value={60} variant="glow" className="h-1 mt-2" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}