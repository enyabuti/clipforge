'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@clipforge/ui'
import { Button } from '@clipforge/ui'
import { Badge } from '@clipforge/ui'
import { sampleData } from '@clipforge/core/src/sample-data'
import { 
  Play,
  Pause,
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  MessageSquare,
  Edit3,
  Download,
  Share2,
  Calendar,
  AlertTriangle,
  Sparkles,
  ThumbsUp,
  ThumbsDown,
  Flag,
  MoreHorizontal,
  Volume2,
  VolumeX,
  SkipForward,
  SkipBack,
  Maximize,
  User,
  Star,
  Target,
  TrendingUp,
  Filter,
  Search,
  Archive
} from 'lucide-react'

interface ReviewItem {
  id: string
  clipId: string
  title: string
  format: string
  duration: number
  thumbnailUrl: string
  videoUrl: string
  status: 'pending' | 'approved' | 'rejected' | 'needs_changes'
  assignedTo: string
  submittedAt: Date
  reviewedAt?: Date
  reviewer?: string
  score: number
  issues: string[]
  comments: ReviewComment[]
  tags: string[]
  priority: 'low' | 'medium' | 'high'
}

interface ReviewComment {
  id: string
  author: string
  text: string
  timestamp: Date
  type: 'note' | 'issue' | 'approval'
}

export default function ReviewPage() {
  const [selectedItem, setSelectedItem] = useState<ReviewItem | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [filterStatus, setFilterStatus] = useState<string>('pending')

  // Mock review items based on our clips
  const reviewItems: ReviewItem[] = [
    {
      id: 'review_001',
      clipId: sampleData.clips[0].id,
      title: sampleData.clips[0].title,
      format: sampleData.clips[0].format,
      duration: sampleData.clips[0].length,
      thumbnailUrl: '/thumbnails/biggest-lie-review.jpg',
      videoUrl: sampleData.clips[0].fileUrl,
      status: 'pending',
      assignedTo: 'Sarah Chen',
      submittedAt: new Date(Date.now() - 45 * 60 * 1000), // 45 min ago
      score: 0.94,
      issues: [],
      comments: [
        {
          id: 'comment_001',
          author: 'AI Analyzer',
          text: 'Strong hook detected. High engagement potential.',
          timestamp: new Date(Date.now() - 45 * 60 * 1000),
          type: 'note'
        }
      ],
      tags: ['career', 'viral-potential', 'high-score'],
      priority: 'high'
    },
    {
      id: 'review_002',
      clipId: sampleData.clips[1].id,
      title: sampleData.clips[1].title,
      format: sampleData.clips[1].format,
      duration: sampleData.clips[1].length,
      thumbnailUrl: '/thumbnails/salary-negotiation-review.jpg',
      videoUrl: sampleData.clips[1].fileUrl,
      status: 'needs_changes',
      assignedTo: 'Mike Rodriguez',
      submittedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      reviewedAt: new Date(Date.now() - 30 * 60 * 1000), // 30 min ago
      reviewer: 'Sarah Chen',
      score: 0.91,
      issues: ['audio_levels', 'caption_timing'],
      comments: [
        {
          id: 'comment_002',
          author: 'Sarah Chen',
          text: 'Great content but audio levels need adjustment at 0:23. Caption timing is slightly off.',
          timestamp: new Date(Date.now() - 30 * 60 * 1000),
          type: 'issue'
        },
        {
          id: 'comment_003',
          author: 'Mike Rodriguez',
          text: 'Working on audio fixes now. ETA 20 minutes.',
          timestamp: new Date(Date.now() - 15 * 60 * 1000),
          type: 'note'
        }
      ],
      tags: ['salary', 'needs-audio-fix'],
      priority: 'medium'
    },
    {
      id: 'review_003',
      clipId: 'clip_003',
      title: 'Stop Networking the Wrong Way',
      format: '9:16',
      duration: 42,
      thumbnailUrl: '/thumbnails/networking-review.jpg',
      videoUrl: '/clips/networking-wrong-way.mp4',
      status: 'approved',
      assignedTo: 'Alex Kim',
      submittedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
      reviewedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
      reviewer: 'Sarah Chen',
      score: 0.87,
      issues: [],
      comments: [
        {
          id: 'comment_004',
          author: 'Sarah Chen',
          text: 'Approved for publishing. Strong networking advice with good pacing.',
          timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
          type: 'approval'
        }
      ],
      tags: ['networking', 'approved', 'ready-publish'],
      priority: 'medium'
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="warning" className="gap-1"><Clock className="h-3 w-3" />Pending Review</Badge>
      case 'approved':
        return <Badge variant="success" className="gap-1"><CheckCircle className="h-3 w-3" />Approved</Badge>
      case 'rejected':
        return <Badge variant="destructive" className="gap-1"><XCircle className="h-3 w-3" />Rejected</Badge>
      case 'needs_changes':
        return <Badge variant="warning" className="gap-1"><AlertTriangle className="h-3 w-3" />Needs Changes</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-400 bg-red-400/10 border-red-400/20'
      case 'medium': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20'
      case 'low': return 'text-green-400 bg-green-400/10 border-green-400/20'
      default: return 'text-gray-400 bg-gray-400/10 border-gray-400/20'
    }
  }

  const formatTimeAgo = (date: Date) => {
    const minutes = Math.floor((Date.now() - date.getTime()) / (1000 * 60))
    if (minutes < 60) return `${minutes}m ago`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours}h ago`
    const days = Math.floor(hours / 24)
    return `${days}d ago`
  }

  const filteredItems = reviewItems.filter(item => 
    filterStatus === 'all' || item.status === filterStatus
  )

  const approveItem = (id: string) => {
    console.log('Approving item:', id)
    // Handle approval logic
  }

  const rejectItem = (id: string) => {
    console.log('Rejecting item:', id)
    // Handle rejection logic
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="border-b border-border/50 bg-card/20 backdrop-blur-xl">
        <div className="p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
                Review & Approval
              </h1>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20">
                <Eye className="h-4 w-4 text-yellow-500" />
                <span className="text-xs font-medium text-yellow-500">Quality Control</span>
              </div>
            </div>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Review AI-generated clips, provide feedback, and approve content for publishing.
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
                <Clock className="h-8 w-8 mx-auto mb-3 text-yellow-400" />
                <p className="text-sm font-medium text-muted-foreground mb-1">Pending</p>
                <p className="text-2xl font-bold text-yellow-400">
                  {reviewItems.filter(item => item.status === 'pending').length}
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-gradient-to-br from-card to-card/30">
              <CardContent className="p-6 text-center">
                <CheckCircle className="h-8 w-8 mx-auto mb-3 text-green-400" />
                <p className="text-sm font-medium text-muted-foreground mb-1">Approved</p>
                <p className="text-2xl font-bold text-green-400">
                  {reviewItems.filter(item => item.status === 'approved').length}
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-gradient-to-br from-card to-card/30">
              <CardContent className="p-6 text-center">
                <AlertTriangle className="h-8 w-8 mx-auto mb-3 text-orange-400" />
                <p className="text-sm font-medium text-muted-foreground mb-1">Needs Changes</p>
                <p className="text-2xl font-bold text-orange-400">
                  {reviewItems.filter(item => item.status === 'needs_changes').length}
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-gradient-to-br from-card to-card/30">
              <CardContent className="p-6 text-center">
                <Target className="h-8 w-8 mx-auto mb-3 text-blue-400" />
                <p className="text-sm font-medium text-muted-foreground mb-1">Avg Score</p>
                <p className="text-2xl font-bold text-blue-400">
                  {Math.round(reviewItems.reduce((sum, item) => sum + item.score, 0) / reviewItems.length * 100)}%
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            
            {/* Review Queue */}
            <div className="xl:col-span-2 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">Review Queue</h2>
                <div className="flex items-center gap-3">
                  <select 
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="px-3 py-1 bg-background border border-border rounded-lg text-sm focus-ring"
                  >
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="needs_changes">Needs Changes</option>
                    <option value="rejected">Rejected</option>
                  </select>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Filter className="h-4 w-4" />
                    Filter
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                {filteredItems.map((item) => (
                  <Card 
                    key={item.id}
                    className={`cursor-pointer transition-all duration-200 border-border/50 hover:shadow-lg ${
                      selectedItem?.id === item.id ? 'ring-2 ring-primary/50 bg-primary/5' : ''
                    }`}
                    onClick={() => setSelectedItem(item)}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-24 h-16 bg-muted rounded-lg flex items-center justify-center border border-border/50">
                          <Play className="h-6 w-6 text-muted-foreground" />
                        </div>
                        
                        <div className="flex-1 space-y-3">
                          <div className="flex items-start justify-between">
                            <div className="space-y-1">
                              <h3 className="font-semibold text-foreground">{item.title}</h3>
                              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                <span>{item.format}</span>
                                <span>{item.duration}s</span>
                                <span className="flex items-center gap-1">
                                  <Star className="h-3 w-3" />
                                  {Math.round(item.score * 100)}%
                                </span>
                              </div>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                              {getStatusBadge(item.status)}
                              <Badge variant="outline" className={`text-xs ${getPriorityColor(item.priority)}`}>
                                {item.priority}
                              </Badge>
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <User className="h-3 w-3" />
                                {item.assignedTo}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {formatTimeAgo(item.submittedAt)}
                              </span>
                              {item.comments.length > 0 && (
                                <span className="flex items-center gap-1">
                                  <MessageSquare className="h-3 w-3" />
                                  {item.comments.length}
                                </span>
                              )}
                            </div>

                            <div className="flex gap-2">
                              {item.status === 'pending' && (
                                <>
                                  <Button 
                                    size="sm" 
                                    variant="outline"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      rejectItem(item.id)
                                    }}
                                    className="gap-1 text-red-400 hover:text-red-300"
                                  >
                                    <XCircle className="h-3 w-3" />
                                    Reject
                                  </Button>
                                  <Button 
                                    size="sm"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      approveItem(item.id)
                                    }}
                                    className="gap-1"
                                  >
                                    <CheckCircle className="h-3 w-3" />
                                    Approve
                                  </Button>
                                </>
                              )}
                              {item.status === 'approved' && (
                                <Button size="sm" variant="outline" className="gap-1">
                                  <Share2 className="h-3 w-3" />
                                  Publish
                                </Button>
                              )}
                            </div>
                          </div>

                          {item.issues.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {item.issues.map((issue, i) => (
                                <Badge key={i} variant="destructive" className="text-xs">
                                  {issue.replace('_', ' ')}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Preview & Comments */}
            <div className="space-y-6">
              {selectedItem ? (
                <>
                  {/* Video Preview */}
                  <Card className="border-border/50 bg-gradient-to-br from-card to-card/30">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg">{selectedItem.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                        <div className="text-center space-y-2">
                          <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                            <Play className="h-8 w-8 text-primary" />
                          </div>
                          <p className="text-sm text-muted-foreground">Video Preview</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="outline">
                            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                          </Button>
                          <Button size="sm" variant="outline">
                            <SkipBack className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <SkipForward className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="outline">
                            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                          </Button>
                          <Button size="sm" variant="outline">
                            <Maximize className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Comments & Feedback */}
                  <Card className="border-border/50 bg-gradient-to-br from-card to-card/30">
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <MessageSquare className="h-5 w-5" />
                          Comments
                        </span>
                        <Badge variant="outline">{selectedItem.comments.length}</Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3 max-h-60 overflow-y-auto">
                        {selectedItem.comments.map((comment) => (
                          <div key={comment.id} className="p-3 bg-muted/30 rounded-lg">
                            <div className="flex items-start justify-between mb-2">
                              <span className="text-sm font-medium">{comment.author}</span>
                              <span className="text-xs text-muted-foreground">
                                {formatTimeAgo(comment.timestamp)}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground">{comment.text}</p>
                          </div>
                        ))}
                      </div>

                      <div className="pt-3 border-t border-border/50">
                        <textarea
                          className="w-full px-3 py-2 bg-background border border-border rounded-lg focus-ring resize-none"
                          rows={3}
                          placeholder="Add your review comment..."
                        />
                        <div className="flex justify-between items-center mt-2">
                          <div className="flex gap-1">
                            <Button size="sm" variant="outline">
                              <Flag className="h-4 w-4" />
                            </Button>
                          </div>
                          <Button size="sm">
                            Add Comment
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </>
              ) : (
                <Card className="border-border/50 bg-gradient-to-br from-card to-card/30">
                  <CardContent className="p-8 text-center">
                    <Eye className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-lg font-medium mb-2">Select an Item to Review</h3>
                    <p className="text-sm text-muted-foreground">
                      Choose a clip from the queue to start reviewing
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}