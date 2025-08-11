import { Video, Moment, Clip, Client, Job, KPI } from './types'

// Sample video data based on the provided YouTube link
export const sampleVideo: Video = {
  id: '0Uu_VJeVVfo',
  url: 'https://www.youtube.com/live/0Uu_VJeVVfo?si=FC9noD6vv5sw1vnJ',
  title: 'Live Q&A: Breaking into Tech - Career Advice, Interview Tips & Salary Negotiation',
  description: 'Join our live stream for career guidance! We\'ll cover breaking into tech, acing technical interviews, negotiating salaries, and building your professional network. Perfect for bootcamp grads, career changers, and junior developers looking to level up.',
  thumbnail: '/api/placeholder/640/360',
  duration: 3847, // ~1 hour 4 minutes
  chapters: [
    { title: 'Welcome & Introductions', start: 0 },
    { title: 'Breaking into Tech Without a CS Degree', start: 245 },
    { title: 'Building Your GitHub Portfolio', start: 567 },
    { title: 'Technical Interview Strategies', start: 892 },
    { title: 'Salary Negotiation Deep Dive', start: 1456 },
    { title: 'Networking & Building Connections', start: 2134 },
    { title: 'Remote Work Best Practices', start: 2789 },
    { title: 'Q&A Session', start: 3234 },
  ],
  transcript: 'Live transcript would be extracted here...',
  uploadedAt: new Date('2024-12-15T19:00:00Z'),
  processedAt: new Date('2024-12-15T19:05:00Z'),
  status: 'processed'
}

// High-value moments detected from the career advice stream
export const sampleMoments: Moment[] = [
  {
    id: 'moment_001',
    videoId: '0Uu_VJeVVfo',
    start_s: 267,
    end_s: 312,
    score: 0.94,
    reason: 'Viral opener about common misconception - perfect hook for career changers',
    title_options: [
      'The Biggest Lie About Breaking into Tech',
      'You Don\'t Need a CS Degree to Succeed',
      'This Myth is Killing Your Tech Career Dreams'
    ],
    keywords: ['career change', 'no degree', 'tech jobs', 'bootcamp'],
    hook_type: 'insight',
    transcript: 'The biggest lie in tech is that you need a computer science degree. I personally hired over 200 developers, and some of my best hires came from bootcamps, self-taught backgrounds, even art majors who learned to code. What matters is your ability to solve problems and build things.',
    confidence: 0.94,
    engagement_prediction: 0.87,
    createdAt: new Date(),
  },
  {
    id: 'moment_002',
    videoId: '0Uu_VJeVVfo',
    start_s: 1478,
    end_s: 1523,
    score: 0.91,
    reason: 'Specific salary negotiation tactic with concrete numbers - highly actionable',
    title_options: [
      'How I Increased My Offer by $25K in One Email',
      'The Salary Negotiation Script That Never Fails',
      'Use This Line to Get a Higher Tech Salary'
    ],
    keywords: ['salary negotiation', '$25K', 'email script', 'offer'],
    hook_type: 'story',
    transcript: 'I once got a $25,000 increase just by saying: "I\'m very excited about this role, but the salary is below my target range of X to Y. Is there flexibility here?" The key is being specific about your range and asking for flexibility, not making demands.',
    confidence: 0.91,
    engagement_prediction: 0.93,
    createdAt: new Date(),
  },
  {
    id: 'moment_003',
    videoId: '0Uu_VJeVVfo',
    start_s: 934,
    end_s: 978,
    score: 0.89,
    reason: 'Technical interview insight that solves common fear - very relatable',
    title_options: [
      'The Interview Question That Scares Everyone',
      'What to Say When You Don\'t Know the Answer',
      'Turn Your Weakness into a Strength in Interviews'
    ],
    keywords: ['technical interview', 'don\'t know', 'weakness', 'honesty'],
    hook_type: 'insight',
    transcript: 'When you don\'t know something in a technical interview, don\'t panic. Say: "I haven\'t worked with that specific technology, but here\'s how I would approach learning it, and here\'s a similar problem I solved." They\'re testing your problem-solving process, not just your knowledge.',
    confidence: 0.89,
    engagement_prediction: 0.85,
    createdAt: new Date(),
  },
  {
    id: 'moment_004',
    videoId: '0Uu_VJeVVfo',
    start_s: 2156,
    end_s: 2198,
    score: 0.87,
    reason: 'Networking strategy that\'s counterintuitive and actionable',
    title_options: [
      'Stop Networking the Wrong Way',
      'Why Cold LinkedIn Messages Don\'t Work',
      'The Networking Approach That Actually Gets Replies'
    ],
    keywords: ['networking', 'linkedin', 'cold messages', 'strategy'],
    hook_type: 'insight',
    transcript: 'Stop sending cold "I\'d love to pick your brain" messages. Instead, share something valuable first. Comment thoughtfully on their posts, share their content, or send them an article they\'d find interesting. Build a relationship before asking for anything.',
    confidence: 0.87,
    engagement_prediction: 0.82,
    createdAt: new Date(),
  },
  {
    id: 'moment_005',
    videoId: '0Uu_VJeVVfo',
    start_s: 2834,
    end_s: 2876,
    score: 0.85,
    reason: 'Remote work productivity tip with specific actionable advice',
    title_options: [
      'The Remote Work Habit That Changed Everything',
      'Why Your Home Office is Killing Your Productivity',
      'The 5-Minute Rule for Remote Workers'
    ],
    keywords: ['remote work', 'productivity', 'home office', '5-minute rule'],
    hook_type: 'insight',
    transcript: 'Here\'s the remote work habit that transformed my productivity: the 5-minute context switch rule. Whenever you finish a task, take 5 minutes to write down what you just did and what comes next. Your future self will thank you when you return from that Slack rabbit hole.',
    confidence: 0.85,
    engagement_prediction: 0.79,
    createdAt: new Date(),
  }
]

// Generated clips from the moments
export const sampleClips: Clip[] = [
  {
    id: 'clip_001',
    momentId: 'moment_001',
    videoId: '0Uu_VJeVVfo',
    title: 'The Biggest Lie About Breaking into Tech',
    format: '9:16',
    length: 45,
    fileUrl: '/clips/biggest-lie-tech-9x16.mp4',
    thumbnailUrl: '/thumbnails/biggest-lie-tech-thumb.jpg',
    captions: {
      srt: '/captions/biggest-lie-tech.srt',
      vtt: '/captions/biggest-lie-tech.vtt'
    },
    status: 'completed',
    score: 0.94,
    createdAt: new Date('2024-12-15T20:15:00Z'),
    renderedAt: new Date('2024-12-15T20:18:00Z'),
    metadata: {
      renderTime: '3m 12s',
      fileSize: '45MB',
      views: 12400,
      engagement_rate: 0.087,
    }
  },
  {
    id: 'clip_002',
    momentId: 'moment_002',
    videoId: '0Uu_VJeVVfo',
    title: 'How I Increased My Offer by $25K in One Email',
    format: '9:16',
    length: 45,
    fileUrl: '/clips/salary-negotiation-9x16.mp4',
    thumbnailUrl: '/thumbnails/salary-negotiation-thumb.jpg',
    captions: {
      srt: '/captions/salary-negotiation.srt',
      vtt: '/captions/salary-negotiation.vtt'
    },
    status: 'completed',
    score: 0.91,
    createdAt: new Date('2024-12-15T20:20:00Z'),
    renderedAt: new Date('2024-12-15T20:23:00Z'),
    metadata: {
      renderTime: '3m 45s',
      fileSize: '47MB',
      views: 8900,
      engagement_rate: 0.093,
    }
  }
]

// Sample client/creator data
export const sampleClient: Client = {
  id: 'client_001',
  name: 'TechCareer Coach',
  email: 'coach@techcareer.com',
  avatar: '/avatars/tech-coach.jpg',
  brandKit: {
    primaryColor: '#3B82F6',
    secondaryColor: '#1D4ED8',
    accentColor: '#F59E0B',
    logoUrl: '/brand/tech-coach-logo.png',
    fonts: {
      heading: 'Inter Bold',
      body: 'Inter Regular'
    }
  },
  subscription: 'pro',
  createdAt: new Date('2024-11-01'),
  settings: {
    autoApprove: false,
    defaultFormats: ['9:16', '1:1'],
    notificationPreferences: {
      email: true,
      push: true,
      slack: false
    }
  }
}

// Sample job/workflow data
export const sampleJobs: Job[] = [
  {
    id: 'job_001',
    videoId: '0Uu_VJeVVfo',
    clientId: 'client_001',
    type: 'full_workflow',
    status: 'completed',
    progress: 100,
    createdAt: new Date('2024-12-15T19:05:00Z'),
    completedAt: new Date('2024-12-15T20:45:00Z'),
    steps: [
      { name: 'Upload & Extract', status: 'completed', progress: 100 },
      { name: 'AI Analysis', status: 'completed', progress: 100 },
      { name: 'Clip Generation', status: 'completed', progress: 100 },
      { name: 'Review & Approval', status: 'completed', progress: 100 }
    ],
    settings: {
      targetFormats: ['9:16'],
      clipLength: 45,
      minScore: 0.8,
      maxClips: 5
    },
    results: {
      clipsGenerated: 5,
      approvedClips: 5,
      totalViews: 34200,
      avgEngagement: 0.089
    }
  }
]

// Sample KPIs
export const sampleKPIs: KPI[] = [
  {
    id: 'kpi_001',
    clientId: 'client_001',
    date: new Date('2024-12-15'),
    clipsGenerated: 5,
    totalWatchTime: 2847, // seconds
    avgAiAccuracy: 0.91,
    totalViews: 34200,
    engagementRate: 0.089,
    conversionRate: 0.034,
    revenue: 1250.00
  }
]

// Export all sample data
export const sampleData = {
  video: sampleVideo,
  moments: sampleMoments,
  clips: sampleClips,
  client: sampleClient,
  jobs: sampleJobs,
  kpis: sampleKPIs
}