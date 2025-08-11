import { BrandKit } from './types'

export const DEFAULT_BRAND_KIT: Omit<BrandKit, 'id' | 'created_at' | 'updated_at'> = {
  brand_name: 'ClipForge Demo',
  colors: {
    primary: '#F6C945',
    secondary: '#111111',
    accent: '#FFFFFF',
  },
  font: {
    family: 'Inter',
    weight_bold: 800,
  },
  caption: {
    max_lines: 3,
    highlight_words: ['resume', 'offer', 'interview', 'mistake', 'career', 'job', 'salary'],
  },
  watermark: {
    enabled: true,
    position: 'top-right',
    opacity: 0.85,
  },
  thumbnail: {
    style: 'bold',
    emoji: true,
    border: true,
  },
}

export const CLIP_CONSTRAINTS = {
  MIN_DURATION_S: 15,
  MAX_DURATION_S: 65,
  TARGET_DURATIONS: [30, 45, 60],
  SILENCE_THRESHOLD_MS: 300,
} as const

export const QC_THRESHOLDS = {
  MIN_SPEECH_CONFIDENCE: 0.85,
  MIN_REFRAME_CONFIDENCE: 0.7,
  MIN_TRANSCRIPT_CONFIDENCE: 0.85,
} as const

export const MOMENTS_CONFIG = {
  TARGET_PER_HOUR: 15,
  MIN_SCORE: 0.6,
  HOOK_TYPES: ['insight', 'punchline', 'question', 'story'] as const,
} as const

export const RETRY_CONFIG = {
  MAX_RETRIES: 3,
  BASE_DELAY_MS: 1000,
  MAX_DELAY_MS: 30000,
} as const

export const LINKEDIN_CAPTION_TEMPLATES = {
  'tech-coach': {
    templates: [
      '🚀 Here\'s what most people get wrong about {topic}:\n\n{insight}\n\n💡 The key insight: {key_point}\n\n#CareerAdvice #TechCareers #JobSearch',
      '⚠️ This {topic} mistake costs you job offers:\n\n{problem}\n\n✅ Instead, try this: {solution}\n\n#InterviewTips #CareerGrowth #TechJobs',
      '🎯 Quick {topic} tip that changed everything:\n\n{insight}\n\nWho else has experienced this?\n\n#CareerHacks #ProfessionalDevelopment'
    ],
    hashtags: ['#CareerAdvice', '#TechCareers', '#JobSearch', '#InterviewTips', '#CareerGrowth', '#TechJobs', '#ProfessionalDevelopment', '#CareerHacks'],
    cta: 'Save this for your next job search! 📌'
  }
} as const