import { z } from 'zod'
import { retryWithBackoff } from '@clipforge/core'

const LinkedInPostSchema = z.object({
  content: z.string(),
  media_url: z.string().url().optional(),
  media_type: z.enum(['video', 'image', 'article']).optional(),
  hashtags: z.array(z.string()).optional(),
  call_to_action: z.string().optional(),
  schedule_time: z.date().optional(),
  visibility: z.enum(['public', 'connections', 'logged_in']).default('public'),
})

const ScheduledPostSchema = z.object({
  post_id: z.string(),
  status: z.enum(['scheduled', 'posted', 'failed', 'draft']),
  scheduled_time: z.date().optional(),
  posted_time: z.date().optional(),
  linkedin_post_id: z.string().optional(),
  error: z.string().optional(),
  metrics: z.object({
    impressions: z.number().optional(),
    likes: z.number().optional(),
    comments: z.number().optional(),
    shares: z.number().optional(),
    clicks: z.number().optional(),
  }).optional(),
})

const CaptionTemplateSchema = z.object({
  template_id: z.string(),
  name: z.string(),
  template: z.string(), // Template with {variables}
  variables: z.array(z.string()),
  hashtags: z.array(z.string()),
  cta_options: z.array(z.string()),
  category: z.string().optional(),
})

export type LinkedInPost = z.infer<typeof LinkedInPostSchema>
export type ScheduledPost = z.infer<typeof ScheduledPostSchema>
export type CaptionTemplate = z.infer<typeof CaptionTemplateSchema>

export interface LiGoConfig {
  apiKey: string
  baseUrl?: string
  linkedinAccessToken?: string
}

export class LiGoClient {
  private apiKey: string
  private baseUrl: string
  private linkedinAccessToken?: string

  constructor(config: LiGoConfig) {
    this.apiKey = config.apiKey
    this.baseUrl = config.baseUrl || 'https://api.ligo.social/v1'
    this.linkedinAccessToken = config.linkedinAccessToken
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
          ...(this.linkedinAccessToken && {
            'X-LinkedIn-Token': this.linkedinAccessToken
          }),
          ...options.headers,
        },
      })

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(`LiGo API error: ${response.status} ${errorText}`)
      }

      return response.json()
    })
  }

  async schedulePost(post: LinkedInPost): Promise<ScheduledPost> {
    const validatedPost = LinkedInPostSchema.parse(post)
    
    const response = await this.makeRequest<ScheduledPost>(
      '/posts/schedule',
      {
        method: 'POST',
        body: JSON.stringify(validatedPost),
      }
    )

    return ScheduledPostSchema.parse(response)
  }

  async postImmediately(post: LinkedInPost): Promise<ScheduledPost> {
    const validatedPost = LinkedInPostSchema.parse(post)
    
    const response = await this.makeRequest<ScheduledPost>(
      '/posts/publish',
      {
        method: 'POST',
        body: JSON.stringify(validatedPost),
      }
    )

    return ScheduledPostSchema.parse(response)
  }

  async getPostStatus(postId: string): Promise<ScheduledPost> {
    const response = await this.makeRequest<ScheduledPost>(
      `/posts/${postId}/status`
    )

    return ScheduledPostSchema.parse(response)
  }

  async getScheduledPosts(
    limit: number = 50,
    offset: number = 0
  ): Promise<ScheduledPost[]> {
    const response = await this.makeRequest<{ posts: ScheduledPost[] }>(
      `/posts?limit=${limit}&offset=${offset}`
    )

    return response.posts.map(post => ScheduledPostSchema.parse(post))
  }

  async cancelScheduledPost(postId: string): Promise<void> {
    await this.makeRequest(
      `/posts/${postId}/cancel`,
      { method: 'DELETE' }
    )
  }

  async getCaptionTemplates(category?: string): Promise<CaptionTemplate[]> {
    const queryParam = category ? `?category=${encodeURIComponent(category)}` : ''
    
    const response = await this.makeRequest<{ templates: CaptionTemplate[] }>(
      `/templates${queryParam}`
    )

    return response.templates.map(template => CaptionTemplateSchema.parse(template))
  }

  async generateCaptionFromTemplate(
    templateId: string,
    variables: Record<string, string>,
    selectedHashtags?: string[],
    selectedCta?: string
  ): Promise<{ content: string; hashtags: string[] }> {
    const response = await this.makeRequest<{ content: string; hashtags: string[] }>(
      '/captions/generate',
      {
        method: 'POST',
        body: JSON.stringify({
          template_id: templateId,
          variables,
          hashtags: selectedHashtags,
          cta: selectedCta,
        }),
      }
    )

    return response
  }

  async getPostMetrics(postId: string): Promise<ScheduledPost['metrics']> {
    const response = await this.makeRequest<{ metrics: ScheduledPost['metrics'] }>(
      `/posts/${postId}/metrics`
    )

    return response.metrics
  }

  async testConnection(): Promise<boolean> {
    try {
      await this.makeRequest('/health')
      return true
    } catch {
      return false
    }
  }

  async validateLinkedInToken(): Promise<{ valid: boolean; profile?: any }> {
    try {
      const response = await this.makeRequest<{ valid: boolean; profile?: any }>(
        '/auth/linkedin/validate'
      )
      return response
    } catch {
      return { valid: false }
    }
  }

  // Helper method for scheduling clips with smart captions
  async scheduleClipWithTemplate(
    clipData: {
      videoUrl: string
      title: string
      keywords: string[]
      topic: string
      insight?: string
      problem?: string
      solution?: string
    },
    templateCategory: string = 'tech-coach',
    scheduleTime?: Date
  ): Promise<ScheduledPost> {
    // Get appropriate template
    const templates = await this.getCaptionTemplates(templateCategory)
    if (templates.length === 0) {
      throw new Error(`No templates found for category: ${templateCategory}`)
    }

    // Use first template (could be smarter selection based on content type)
    const template = templates[0]

    // Generate caption
    const { content, hashtags } = await this.generateCaptionFromTemplate(
      template.template_id,
      {
        topic: clipData.topic,
        insight: clipData.insight || clipData.title,
        problem: clipData.problem || `Common ${clipData.topic} mistake`,
        solution: clipData.solution || `Better ${clipData.topic} approach`,
        key_point: clipData.keywords[0] || clipData.topic,
      },
      clipData.keywords.map(k => `#${k.replace(/\s+/g, '')}`).slice(0, 5), // Convert to hashtags
      template.cta_options[0] // Use first CTA option
    )

    // Schedule the post
    const post: LinkedInPost = {
      content,
      media_url: clipData.videoUrl,
      media_type: 'video',
      hashtags,
      schedule_time: scheduleTime,
      visibility: 'public',
    }

    return this.schedulePost(post)
  }

  // Batch schedule multiple clips
  async scheduleMultipleClips(
    clips: Array<{
      videoUrl: string
      title: string
      keywords: string[]
      topic: string
      scheduleTime?: Date
    }>,
    templateCategory: string = 'tech-coach',
    intervalMinutes: number = 60 // Space posts 1 hour apart
  ): Promise<ScheduledPost[]> {
    const results: ScheduledPost[] = []
    
    for (let i = 0; i < clips.length; i++) {
      const clip = clips[i]
      const scheduleTime = clip.scheduleTime || new Date(Date.now() + (i * intervalMinutes * 60 * 1000))
      
      try {
        const result = await this.scheduleClipWithTemplate(
          { ...clip },
          templateCategory,
          scheduleTime
        )
        results.push(result)
      } catch (error) {
        console.error(`Failed to schedule clip ${i}:`, error)
        // Continue with other clips
      }
      
      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 100))
    }

    return results
  }
}