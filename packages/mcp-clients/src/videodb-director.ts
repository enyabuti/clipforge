import { z } from 'zod'
import { retryWithBackoff, AspectRatioType } from '@clipforge/core'

const ClipRequestSchema = z.object({
  video_id: z.string(),
  start_time: z.number(),
  end_time: z.number(),
  aspect_ratio: z.enum(['9:16', '1:1', '16:9']),
  remove_silence: z.boolean().default(true),
  silence_threshold_ms: z.number().default(300),
  normalize_audio: z.boolean().default(true),
  generate_captions: z.boolean().default(true),
  auto_reframe: z.boolean().default(true),
  brand_kit: z.object({
    font_family: z.string(),
    font_weight: z.number(),
    primary_color: z.string(),
    secondary_color: z.string(),
    watermark_url: z.string().optional(),
    watermark_position: z.enum(['top-left', 'top-right', 'bottom-left', 'bottom-right']).optional(),
  }).optional(),
})

const ClipResponseSchema = z.object({
  job_id: z.string(),
  status: z.enum(['queued', 'processing', 'completed', 'failed']),
  progress: z.number().min(0).max(1).optional(),
  result: z.object({
    mp4_url: z.string().url(),
    srt_file: z.string(),
    thumbnail_url: z.string().url(),
    qc_metrics: z.object({
      speech_confidence: z.number().min(0).max(1),
      face_occlusion_detected: z.boolean(),
      reframe_confidence: z.number().min(0).max(1),
      audio_levels_ok: z.boolean(),
    }),
  }).optional(),
  error: z.string().optional(),
})

const BatchClipRequestSchema = z.object({
  video_id: z.string(),
  clips: z.array(ClipRequestSchema.omit({ video_id: true })),
})

export type ClipRequest = z.infer<typeof ClipRequestSchema>
export type ClipResponse = z.infer<typeof ClipResponseSchema>
export type BatchClipRequest = z.infer<typeof BatchClipRequestSchema>

export interface VideoDBDirectorConfig {
  apiKey: string
  baseUrl?: string
}

export class VideoDBDirectorClient {
  private apiKey: string
  private baseUrl: string

  constructor(config: VideoDBDirectorConfig) {
    this.apiKey = config.apiKey
    this.baseUrl = config.baseUrl || 'https://api.videodb.io/director/v1'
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
        throw new Error(`VideoDB Director API error: ${response.status} ${errorText}`)
      }

      return response.json()
    })
  }

  async createClip(request: ClipRequest): Promise<ClipResponse> {
    const validatedRequest = ClipRequestSchema.parse(request)
    
    const response = await this.makeRequest<ClipResponse>(
      '/clips',
      {
        method: 'POST',
        body: JSON.stringify(validatedRequest),
      }
    )

    return ClipResponseSchema.parse(response)
  }

  async createBatchClips(request: BatchClipRequest): Promise<ClipResponse[]> {
    const validatedRequest = BatchClipRequestSchema.parse(request)
    
    const response = await this.makeRequest<{ jobs: ClipResponse[] }>(
      '/clips/batch',
      {
        method: 'POST',
        body: JSON.stringify(validatedRequest),
      }
    )

    return response.jobs.map(job => ClipResponseSchema.parse(job))
  }

  async getClipStatus(jobId: string): Promise<ClipResponse> {
    const response = await this.makeRequest<ClipResponse>(
      `/clips/${jobId}/status`
    )

    return ClipResponseSchema.parse(response)
  }

  async pollClipCompletion(
    jobId: string,
    pollInterval: number = 3000,
    timeout: number = 600000 // 10 minutes
  ): Promise<ClipResponse> {
    const startTime = Date.now()

    while (Date.now() - startTime < timeout) {
      const status = await this.getClipStatus(jobId)

      switch (status.status) {
        case 'completed':
          return status

        case 'failed':
          throw new Error(status.error || 'Clip generation failed')

        case 'processing':
        case 'queued':
          await new Promise(resolve => setTimeout(resolve, pollInterval))
          break
      }
    }

    throw new Error('Clip generation timeout exceeded')
  }

  async generateMultipleAspectRatios(
    videoId: string,
    startTime: number,
    endTime: number,
    brandKit?: ClipRequest['brand_kit']
  ): Promise<Record<AspectRatioType, ClipResponse>> {
    const aspectRatios: AspectRatioType[] = ['9:16', '1:1', '16:9']
    
    const requests = aspectRatios.map(aspect => ({
      video_id: videoId,
      start_time: startTime,
      end_time: endTime,
      aspect_ratio: aspect,
      brand_kit: brandKit,
      remove_silence: true,
      silence_threshold_ms: 300,
      normalize_audio: true,
      generate_captions: true,
      auto_reframe: true,
    }))

    const batchResponse = await this.createBatchClips({
      video_id: videoId,
      clips: requests.map(req => ({ 
        start_time: req.start_time,
        end_time: req.end_time,
        aspect_ratio: req.aspect_ratio,
        brand_kit: req.brand_kit,
        remove_silence: req.remove_silence,
        silence_threshold_ms: req.silence_threshold_ms,
        normalize_audio: req.normalize_audio,
        generate_captions: req.generate_captions,
        auto_reframe: req.auto_reframe,
      }))
    })

    const result: Record<AspectRatioType, ClipResponse> = {} as any

    // Poll each job to completion
    for (let i = 0; i < batchResponse.length; i++) {
      const response = batchResponse[i]
      const aspectRatio = aspectRatios[i]
      
      try {
        const completedJob = await this.pollClipCompletion(response.job_id)
        result[aspectRatio] = completedJob
      } catch (error) {
        console.error(`Failed to generate ${aspectRatio} clip:`, error)
        result[aspectRatio] = {
          job_id: response.job_id,
          status: 'failed',
          error: error instanceof Error ? error.message : 'Unknown error'
        }
      }
    }

    return result
  }

  async testConnection(): Promise<boolean> {
    try {
      await this.makeRequest('/health')
      return true
    } catch {
      return false
    }
  }
}