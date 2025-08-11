import { z } from 'zod'

export const ClientSchema = z.object({
  id: z.string(),
  name: z.string(),
  brand_kit_id: z.string(),
  contacts: z.array(z.string()),
  created_at: z.date(),
  updated_at: z.date(),
})

export const VideoSchema = z.object({
  id: z.string(),
  source_url: z.string().url(),
  duration_s: z.number().positive(),
  transcript: z.string(),
  transcript_confidence: z.number().min(0).max(1).optional(),
  chapters: z.array(z.object({
    id: z.string(),
    title: z.string(),
    start_s: z.number().min(0),
    end_s: z.number().min(0),
  })),
  created_at: z.date(),
  updated_at: z.date(),
})

export const MomentSchema = z.object({
  id: z.string(),
  video_id: z.string(),
  start_s: z.number().min(0),
  end_s: z.number().min(0),
  score: z.number().min(0).max(1),
  reason: z.string(),
  title_options: z.array(z.string()),
  keywords: z.array(z.string()),
  hook_type: z.enum(['insight', 'punchline', 'question', 'story']).optional(),
  created_at: z.date(),
  updated_at: z.date(),
})

export const AspectRatio = z.enum(['9:16', '1:1', '16:9'])

export const ClipSchema = z.object({
  id: z.string(),
  moment_id: z.string(),
  aspect: AspectRatio,
  srt: z.string(),
  mp4_url: z.string().url().optional(),
  qc: z.object({
    speech_pct: z.number().min(0).max(1),
    face_ok: z.boolean(),
    profanity_detected: z.boolean(),
    reframe_confidence: z.number().min(0).max(1),
  }),
  render_status: z.enum(['queued', 'rendering', 'completed', 'failed']),
  created_at: z.date(),
  updated_at: z.date(),
})

export const ThumbnailSchema = z.object({
  id: z.string(),
  clip_id: z.string(),
  variant: z.number().int().positive(),
  image_url: z.string().url().optional(),
  headline: z.string(),
  subline: z.string().optional(),
  is_default: z.boolean().default(false),
  created_at: z.date(),
  updated_at: z.date(),
})

export const BrandKitSchema = z.object({
  id: z.string(),
  brand_name: z.string(),
  colors: z.object({
    primary: z.string().regex(/^#[0-9A-F]{6}$/i),
    secondary: z.string().regex(/^#[0-9A-F]{6}$/i),
    accent: z.string().regex(/^#[0-9A-F]{6}$/i),
  }),
  font: z.object({
    family: z.string(),
    weight_bold: z.number().int().min(100).max(900),
  }),
  caption: z.object({
    max_lines: z.number().int().min(1).max(5),
    highlight_words: z.array(z.string()),
  }),
  watermark: z.object({
    enabled: z.boolean(),
    position: z.enum(['top-left', 'top-right', 'bottom-left', 'bottom-right']),
    opacity: z.number().min(0).max(1),
  }),
  thumbnail: z.object({
    style: z.enum(['bold', 'clean', 'dynamic']),
    emoji: z.boolean(),
    border: z.boolean(),
  }),
  created_at: z.date(),
  updated_at: z.date(),
})

export const JobStatus = z.enum(['queued', 'processing', 'completed', 'failed', 'needs_review'])

export const JobSchema = z.object({
  id: z.string(),
  client_id: z.string(),
  video_id: z.string(),
  brand_kit_id: z.string(),
  status: JobStatus,
  metrics: z.object({
    clips_per_hour: z.number().min(0),
    fail_rate: z.number().min(0).max(1),
    avg_render_ms: z.number().min(0),
    first_pass_accept_pct: z.number().min(0).max(1),
  }).optional(),
  error_message: z.string().optional(),
  created_at: z.date(),
  updated_at: z.date(),
})

export const ReviewStatus = z.enum(['pending', 'approved', 'needs_changes'])

export const ReviewSchema = z.object({
  id: z.string(),
  job_id: z.string(),
  token: z.string(),
  status: ReviewStatus,
  clips: z.array(z.object({
    clip_id: z.string(),
    status: ReviewStatus,
    feedback: z.string().optional(),
  })),
  expires_at: z.date(),
  created_at: z.date(),
  updated_at: z.date(),
})

export const KPISchema = z.object({
  clips_today: z.number().min(0),
  avg_watch_time_s: z.number().min(0),
  on_time_sla_pct: z.number().min(0).max(1),
  render_queue_count: z.number().min(0),
})

export type Client = z.infer<typeof ClientSchema>
export type Video = z.infer<typeof VideoSchema>
export type Moment = z.infer<typeof MomentSchema>
export type Clip = z.infer<typeof ClipSchema>
export type Thumbnail = z.infer<typeof ThumbnailSchema>
export type BrandKit = z.infer<typeof BrandKitSchema>
export type Job = z.infer<typeof JobSchema>
export type Review = z.infer<typeof ReviewSchema>
export type KPI = z.infer<typeof KPISchema>
export type AspectRatioType = z.infer<typeof AspectRatio>
export type JobStatusType = z.infer<typeof JobStatus>
export type ReviewStatusType = z.infer<typeof ReviewStatus>