import { z } from 'zod'
import { retryWithBackoff } from '@clipforge/core'

const ThumbnailRequestSchema = z.object({
  video_frame_url: z.string().url(),
  headline: z.string(),
  subline: z.string().optional(),
  brand_colors: z.object({
    primary: z.string().regex(/^#[0-9A-F]{6}$/i),
    secondary: z.string().regex(/^#[0-9A-F]{6}$/i),
    accent: z.string().regex(/^#[0-9A-F]{6}$/i),
  }),
  style: z.enum(['bold', 'clean', 'dynamic']),
  emoji_enabled: z.boolean().default(true),
  border_enabled: z.boolean().default(true),
  variants: z.number().min(1).max(5).default(3),
})

const ThumbnailVariantSchema = z.object({
  variant_id: z.string(),
  image_url: z.string().url(),
  headline: z.string(),
  subline: z.string().optional(),
  composition_type: z.enum(['subject-left', 'subject-center', 'subject-right']),
  confidence_score: z.number().min(0).max(1),
})

const ThumbnailResponseSchema = z.object({
  job_id: z.string(),
  status: z.enum(['queued', 'processing', 'completed', 'failed']),
  progress: z.number().min(0).max(1).optional(),
  variants: z.array(ThumbnailVariantSchema).optional(),
  error: z.string().optional(),
})

export type ThumbnailRequest = z.infer<typeof ThumbnailRequestSchema>
export type ThumbnailVariant = z.infer<typeof ThumbnailVariantSchema>
export type ThumbnailResponse = z.infer<typeof ThumbnailResponseSchema>

export interface OrshotConfig {
  apiKey: string
  baseUrl?: string
}

export class OrshotClient {
  private apiKey: string
  private baseUrl: string

  constructor(config: OrshotConfig) {
    this.apiKey = config.apiKey
    this.baseUrl = config.baseUrl || 'https://api.orshot.com/v1'
  }

  private async makeRequest<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<T> {
    return retryWithBackoff(async () => {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...options,
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          ...options.headers,
        },
      })

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(`Orshot API error: ${response.status} ${errorText}`)
      }

      return response.json()
    })
  }

  async generateThumbnails(request: ThumbnailRequest): Promise<ThumbnailResponse> {
    const validatedRequest = ThumbnailRequestSchema.parse(request)
    
    const response = await this.makeRequest<ThumbnailResponse>(
      '/thumbnails',
      {
        method: 'POST',
        body: JSON.stringify(validatedRequest),
      }
    )

    return ThumbnailResponseSchema.parse(response)
  }

  async getThumbnailStatus(jobId: string): Promise<ThumbnailResponse> {
    const response = await this.makeRequest<ThumbnailResponse>(
      `/thumbnails/${jobId}/status`
    )

    return ThumbnailResponseSchema.parse(response)
  }

  async pollThumbnailCompletion(
    jobId: string,
    pollInterval: number = 2000,
    timeout: number = 120000 // 2 minutes
  ): Promise<ThumbnailResponse> {
    const startTime = Date.now()

    while (Date.now() - startTime < timeout) {
      const status = await this.getThumbnailStatus(jobId)

      switch (status.status) {
        case 'completed':
          return status

        case 'failed':
          throw new Error(status.error || 'Thumbnail generation failed')

        case 'processing':
        case 'queued':
          await new Promise(resolve => setTimeout(resolve, pollInterval))
          break
      }
    }

    throw new Error('Thumbnail generation timeout exceeded')
  }

  async generateBatchThumbnails(
    requests: ThumbnailRequest[]
  ): Promise<ThumbnailResponse[]> {
    const validatedRequests = requests.map(req => ThumbnailRequestSchema.parse(req))
    
    const response = await this.makeRequest<{ jobs: ThumbnailResponse[] }>(
      '/thumbnails/batch',
      {
        method: 'POST',
        body: JSON.stringify({ requests: validatedRequests }),
      }
    )

    return response.jobs.map(job => ThumbnailResponseSchema.parse(job))
  }

  async editThumbnailText(
    thumbnailUrl: string,
    newHeadline: string,
    newSubline?: string
  ): Promise<{ edited_url: string }> {
    const response = await this.makeRequest<{ edited_url: string }>(
      '/thumbnails/edit-text',
      {
        method: 'POST',
        body: JSON.stringify({
          thumbnail_url: thumbnailUrl,
          headline: newHeadline,
          subline: newSubline,
        }),
      }
    )

    return response
  }

  async optimizeThumbnailForPlatform(
    thumbnailUrl: string,
    platform: 'youtube' | 'linkedin' | 'twitter' | 'instagram'
  ): Promise<{ optimized_url: string }> {
    const response = await this.makeRequest<{ optimized_url: string }>(
      '/thumbnails/optimize',
      {
        method: 'POST',
        body: JSON.stringify({
          thumbnail_url: thumbnailUrl,
          platform,
        }),
      }
    )

    return response
  }

  async testConnection(): Promise<boolean> {
    try {
      await this.makeRequest('/health')
      return true
    } catch {
      return false
    }
  }

  // Helper method to generate thumbnails for a clip
  async generateClipThumbnails(
    clipData: {
      videoFrameUrl: string
      title: string
      keywords: string[]
    },
    brandKit: {
      colors: { primary: string; secondary: string; accent: string }
      style: 'bold' | 'clean' | 'dynamic'
      emoji: boolean
      border: boolean
    }
  ): Promise<ThumbnailResponse> {
    // Generate compelling headlines from title and keywords
    const headlines = this.generateHeadlineVariations(clipData.title, clipData.keywords)
    
    const request: ThumbnailRequest = {
      video_frame_url: clipData.videoFrameUrl,
      headline: headlines[0], // Use best headline
      subline: headlines[1] || undefined, // Use second as subline if available
      brand_colors: brandKit.colors,
      style: brandKit.style,
      emoji_enabled: brandKit.emoji,
      border_enabled: brandKit.border,
      variants: 3,
    }

    return this.generateThumbnails(request)
  }

  private generateHeadlineVariations(title: string, keywords: string[]): string[] {
    // Simple headline generation logic - in production this would be more sophisticated
    const variations = [
      title,
      title.replace(/\b\w+\b/g, (word) => 
        keywords.includes(word.toLowerCase()) ? word.toUpperCase() : word
      ),
      `${keywords[0]?.toUpperCase() || 'MUST'} WATCH: ${title}`,
    ]

    return variations.slice(0, 2)
  }
}