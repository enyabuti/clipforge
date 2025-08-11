import { Video, Moment, Clip, Client, Job, KPI } from './types'

// Sample video data based on the provided YouTube link
export const sampleVideo: Video = {
  id: '0Uu_VJeVVfo',
  created_at: new Date('2024-12-15T19:00:00Z'),
  updated_at: new Date('2024-12-15T19:05:00Z'),
  source_url: 'https://www.youtube.com/live/0Uu_VJeVVfo?si=FC9noD6vv5sw1vnJ',
  duration_s: 3847, // ~1 hour 4 minutes
  transcript: 'Live transcript would be extracted here...',
  chapters: [
    { title: 'Welcome & Introductions', id: 'ch_001', start_s: 0, end_s: 245 },
    { title: 'Breaking into Tech Without a CS Degree', id: 'ch_002', start_s: 245, end_s: 567 },
    { title: 'Building Your GitHub Portfolio', id: 'ch_003', start_s: 567, end_s: 892 },
    { title: 'Technical Interview Strategies', id: 'ch_004', start_s: 892, end_s: 1456 },
    { title: 'Salary Negotiation Deep Dive', id: 'ch_005', start_s: 1456, end_s: 2134 },
    { title: 'Networking & Building Connections', id: 'ch_006', start_s: 2134, end_s: 2789 },
    { title: 'Remote Work Best Practices', id: 'ch_007', start_s: 2789, end_s: 3234 },
    { title: 'Q&A Session', id: 'ch_008', start_s: 3234, end_s: 3847 },
  ],
  transcript_confidence: 0.95
}

// High-value moments detected from the career advice stream
export const sampleMoments: Moment[] = [
  {
    id: 'moment_001',
    created_at: new Date(),
    updated_at: new Date(),
    start_s: 267,
    end_s: 312,
    video_id: '0Uu_VJeVVfo',
    score: 0.94,
    reason: 'Viral opener about common misconception - perfect hook for career changers',
    title_options: [
      'The Biggest Lie About Breaking into Tech',
      'You Don\'t Need a CS Degree to Succeed',
      'This Myth is Killing Your Tech Career Dreams'
    ],
    keywords: ['career change', 'no degree', 'tech jobs', 'bootcamp'],
    hook_type: 'insight'
  },
  {
    id: 'moment_002',
    created_at: new Date(),
    updated_at: new Date(),
    start_s: 1478,
    end_s: 1523,
    video_id: '0Uu_VJeVVfo',
    score: 0.91,
    reason: 'Actionable salary negotiation tactic with specific numbers - high engagement',
    title_options: [
      'How I Got a $40K Salary Increase',
      'The Magic Words That Doubled My Salary',
      'Salary Negotiation Script That Always Works'
    ],
    keywords: ['salary negotiation', 'raise', 'compensation', 'promotion'],
    hook_type: 'story'
  },
  {
    id: 'moment_003',
    created_at: new Date(),
    updated_at: new Date(),
    start_s: 934,
    end_s: 979,
    video_id: '0Uu_VJeVVfo',
    score: 0.89,
    reason: 'Counterintuitive interview advice that challenges common wisdom',
    title_options: [
      'Why "Tell Me About Yourself" is a Trap',
      'The Interview Question That Kills Most Candidates',
      'How to Turn Your Weakness Into Your Strength'
    ],
    keywords: ['interview tips', 'technical interviews', 'job search'],
    hook_type: 'question'
  },
  {
    id: 'moment_004',
    created_at: new Date(),
    updated_at: new Date(),
    start_s: 2156,
    end_s: 2201,
    video_id: '0Uu_VJeVVfo',
    score: 0.87,
    reason: 'Practical networking advice with specific platforms and strategies',
    title_options: [
      'How to Network When You\'re an Introvert',
      'The LinkedIn Message That Gets Responses',
      'Building Your Tech Network From Zero'
    ],
    keywords: ['networking', 'linkedin', 'introvert', 'connections'],
    hook_type: 'story'
  },
  {
    id: 'moment_005',
    created_at: new Date(),
    updated_at: new Date(),
    start_s: 3267,
    end_s: 3312,
    video_id: '0Uu_VJeVVfo',
    score: 0.85,
    reason: 'Motivational closer about overcoming impostor syndrome',
    title_options: [
      'You Belong in Tech (Even If You Don\'t Feel Like It)',
      'Beating Impostor Syndrome as a New Developer',
      'The Mindset Shift That Changed My Career'
    ],
    keywords: ['impostor syndrome', 'confidence', 'mindset', 'career'],
    hook_type: 'insight'
  }
]

// Sample clips generated from the moments
export const sampleClips: Clip[] = [
  {
    id: 'clip_001',
    created_at: new Date(),
    updated_at: new Date(),
    moment_id: 'moment_001',
    aspect: '9:16' as const,
    srt: 'Generated captions for the clip...',
    qc: {
      speech_pct: 0.92,
      face_ok: true,
      profanity_detected: false,
      reframe_confidence: 0.88
    },
    render_status: 'completed' as const,
    mp4_url: '/api/placeholder/video/clip_001.mp4'
  },
  {
    id: 'clip_002',
    created_at: new Date(),
    updated_at: new Date(),
    moment_id: 'moment_002',
    aspect: '16:9' as const,
    srt: 'Generated captions for salary negotiation clip...',
    qc: {
      speech_pct: 0.95,
      face_ok: true,
      profanity_detected: false,
      reframe_confidence: 0.91
    },
    render_status: 'completed' as const
  }
]

// Sample client data
export const sampleClient: Client = {
  id: 'client_001',
  name: 'TechCareer Coach',
  brand_kit_id: 'brand_001',
  contacts: ['coach@techcareer.com', 'assistant@techcareer.com'],
  created_at: new Date('2024-01-15'),
  updated_at: new Date()
}

// Sample processing jobs
export const sampleJobs: Job[] = [
  {
    id: 'job_001',
    created_at: new Date('2024-12-15T19:05:00Z'),
    updated_at: new Date('2024-12-15T19:07:00Z'),
    status: 'completed' as const,
    brand_kit_id: 'brand_001',
    video_id: '0Uu_VJeVVfo',
    client_id: 'client_001',
    metrics: {
      clips_per_hour: 12.5,
      fail_rate: 0.05,
      avg_render_ms: 45000,
      first_pass_accept_pct: 0.91
    }
  }
]

// Sample KPI data
export const sampleKPIs: KPI[] = [
  {
    clips_today: 12,
    avg_watch_time_s: 18.4,
    on_time_sla_pct: 0.94,
    render_queue_count: 3
  }
]

// Export aggregated sample data for easy use
export const sampleData = {
  video: sampleVideo,
  moments: sampleMoments,
  clips: sampleClips,
  client: sampleClient,
  jobs: sampleJobs,
  kpis: sampleKPIs
}