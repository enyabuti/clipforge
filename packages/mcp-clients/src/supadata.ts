import { z } from 'zod'
import { retryWithBackoff } from '@clipforge/core'

const SupadataVideoMetaSchema = z.object({
  title: z.string(),
  duration: z.number(),
  thumbnail_url: z.string().url(),
  transcript: z.string(),
  transcript_confidence: z.number().min(0).max(1),
  chapters: z.array(z.object({
    title: z.string(),
    start_time: z.number(),
    end_time: z.number(),
  })),
  description: z.string().optional(),
  view_count: z.number().optional(),
  upload_date: z.string().optional(),
})

const SupadataUploadResponseSchema = z.object({
  upload_id: z.string(),
  status: z.enum(['queued', 'processing', 'completed', 'failed']),
  progress: z.number().min(0).max(1).optional(),
  result: SupadataVideoMetaSchema.optional(),
  error: z.string().optional(),
})

export type SupadataVideoMeta = z.infer<typeof SupadataVideoMetaSchema>
export type SupadataUploadResponse = z.infer<typeof SupadataUploadResponseSchema>

export interface SupadataConfig {
  apiKey: string
  baseUrl?: string
}

export class SupadataClient {
  private apiKey: string
  private baseUrl: string

  constructor(config: SupadataConfig) {
    this.apiKey = config.apiKey
    this.baseUrl = config.baseUrl || 'https://api.supadata.com/v1'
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
        throw new Error(`Supadata API error: ${response.status} ${errorText}`)
      }

      return response.json()
    })
  }

  async fetchYouTubeMetadata(url: string): Promise<SupadataVideoMeta> {
    const response = await this.makeRequest<{ data: SupadataVideoMeta }>(
      '/youtube/extract',
      {
        method: 'POST',
        body: JSON.stringify({ url }),
      }
    )

    return SupadataVideoMetaSchema.parse(response.data)
  }

  async uploadFile(file: File): Promise<{ upload_id: string }> {
    const formData = new FormData()
    formData.append('file', file)

    const response = await fetch(`${this.baseUrl}/upload`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
      },
      body: formData,
    })

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.status}`)
    }

    return response.json()
  }

  async getUploadStatus(uploadId: string): Promise<SupadataUploadResponse> {
    const response = await this.makeRequest<SupadataUploadResponse>(
      `/upload/${uploadId}/status`
    )

    return SupadataUploadResponseSchema.parse(response)
  }

  async pollUploadCompletion(
    uploadId: string, 
    pollInterval: number = 2000,
    timeout: number = 300000 // 5 minutes
  ): Promise<SupadataVideoMeta> {
    const startTime = Date.now()

    while (Date.now() - startTime < timeout) {
      const status = await this.getUploadStatus(uploadId)

      switch (status.status) {
        case 'completed':
          if (!status.result) {
            throw new Error('Upload completed but no result data')
          }
          return status.result

        case 'failed':
          throw new Error(status.error || 'Upload failed')

        case 'processing':
        case 'queued':
          await new Promise(resolve => setTimeout(resolve, pollInterval))
          break
      }
    }

    throw new Error('Upload timeout exceeded')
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