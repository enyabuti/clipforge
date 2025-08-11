import { z } from 'zod'

// Workflow Step Types
export const WorkflowStepSchema = z.object({
  id: z.string(),
  type: z.enum(['upload', 'extract', 'analyze', 'generate', 'review', 'publish']),
  status: z.enum(['pending', 'running', 'completed', 'failed', 'skipped']),
  progress: z.number().min(0).max(100).default(0),
  startedAt: z.date().optional(),
  completedAt: z.date().optional(),
  error: z.string().optional(),
  metadata: z.record(z.any()).optional(),
})

export const WorkflowSchema = z.object({
  id: z.string(),
  videoId: z.string(),
  status: z.enum(['created', 'running', 'completed', 'failed', 'cancelled']),
  steps: z.array(WorkflowStepSchema),
  createdAt: z.date(),
  updatedAt: z.date(),
  completedAt: z.date().optional(),
  settings: z.object({
    targetFormats: z.array(z.enum(['9:16', '1:1', '16:9'])).default(['9:16']),
    clipLength: z.number().min(15).max(120).default(30),
    minScore: z.number().min(0).max(1).default(0.7),
    maxClips: z.number().min(1).max(50).default(10),
    brandKitId: z.string().optional(),
  }),
})

export type WorkflowStep = z.infer<typeof WorkflowStepSchema>
export type Workflow = z.infer<typeof WorkflowSchema>

// Workflow Orchestrator Class
export class WorkflowOrchestrator {
  private workflows: Map<string, Workflow> = new Map()
  private stepHandlers: Map<WorkflowStep['type'], (step: WorkflowStep, workflow: Workflow) => Promise<void>> = new Map()

  constructor() {
    this.registerStepHandlers()
  }

  private registerStepHandlers() {
    this.stepHandlers.set('upload', this.handleUpload.bind(this))
    this.stepHandlers.set('extract', this.handleExtract.bind(this))
    this.stepHandlers.set('analyze', this.handleAnalyze.bind(this))
    this.stepHandlers.set('generate', this.handleGenerate.bind(this))
    this.stepHandlers.set('review', this.handleReview.bind(this))
    this.stepHandlers.set('publish', this.handlePublish.bind(this))
  }

  // Create a new workflow
  createWorkflow(videoId: string, settings?: Partial<Workflow['settings']>): Workflow {
    const workflowId = `wf_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    
    const workflow: Workflow = {
      id: workflowId,
      videoId,
      status: 'created',
      createdAt: new Date(),
      updatedAt: new Date(),
      settings: {
        targetFormats: ['9:16'],
        clipLength: 30,
        minScore: 0.7,
        maxClips: 10,
        ...settings,
      },
      steps: [
        {
          id: 'upload',
          type: 'upload',
          status: 'pending',
          progress: 0,
        },
        {
          id: 'extract',
          type: 'extract',
          status: 'pending',
          progress: 0,
        },
        {
          id: 'analyze',
          type: 'analyze',
          status: 'pending',
          progress: 0,
        },
        {
          id: 'generate',
          type: 'generate',
          status: 'pending',
          progress: 0,
        },
        {
          id: 'review',
          type: 'review',
          status: 'pending',
          progress: 0,
        },
        {
          id: 'publish',
          type: 'publish',
          status: 'pending',
          progress: 0,
        },
      ],
    }

    this.workflows.set(workflowId, workflow)
    return workflow
  }

  // Execute workflow
  async executeWorkflow(workflowId: string): Promise<void> {
    const workflow = this.workflows.get(workflowId)
    if (!workflow) {
      throw new Error(`Workflow ${workflowId} not found`)
    }

    workflow.status = 'running'
    workflow.updatedAt = new Date()

    try {
      for (const step of workflow.steps) {
        if (step.status === 'completed' || step.status === 'skipped') {
          continue
        }

        await this.executeStep(step, workflow)
      }

      workflow.status = 'completed'
      workflow.completedAt = new Date()
    } catch (error) {
      workflow.status = 'failed'
      console.error(`Workflow ${workflowId} failed:`, error)
    }

    workflow.updatedAt = new Date()
  }

  // Execute individual step
  private async executeStep(step: WorkflowStep, workflow: Workflow): Promise<void> {
    const handler = this.stepHandlers.get(step.type)
    if (!handler) {
      throw new Error(`No handler found for step type: ${step.type}`)
    }

    step.status = 'running'
    step.startedAt = new Date()
    step.progress = 0

    try {
      await handler(step, workflow)
      step.status = 'completed'
      step.progress = 100
      step.completedAt = new Date()
    } catch (error) {
      step.status = 'failed'
      step.error = error instanceof Error ? error.message : 'Unknown error'
      throw error
    }
  }

  // Step Handlers
  private async handleUpload(step: WorkflowStep, workflow: Workflow): Promise<void> {
    // Simulate upload progress
    for (let i = 0; i <= 100; i += 10) {
      step.progress = i
      await this.sleep(200)
    }
    
    step.metadata = {
      fileSize: '1.2GB',
      duration: '3847s', // ~1 hour
      format: 'mp4',
      resolution: '1920x1080'
    }
  }

  private async handleExtract(step: WorkflowStep, workflow: Workflow): Promise<void> {
    // Simulate transcript and metadata extraction
    for (let i = 0; i <= 100; i += 15) {
      step.progress = i
      await this.sleep(300)
    }

    step.metadata = {
      transcriptAccuracy: 0.94,
      chaptersDetected: 8,
      speakerCount: 2,
      wordsExtracted: 12547
    }
  }

  private async handleAnalyze(step: WorkflowStep, workflow: Workflow): Promise<void> {
    // Simulate AI analysis for highlight detection
    for (let i = 0; i <= 100; i += 8) {
      step.progress = i
      await this.sleep(400)
    }

    step.metadata = {
      momentsDetected: 23,
      highScoreMoments: 12,
      avgConfidence: 0.87,
      categories: ['career_advice', 'interview_tips', 'salary_negotiation']
    }
  }

  private async handleGenerate(step: WorkflowStep, workflow: Workflow): Promise<void> {
    // Simulate clip generation and rendering
    const clipCount = workflow.settings.maxClips
    
    for (let i = 0; i <= 100; i += 5) {
      step.progress = i
      await this.sleep(500)
    }

    step.metadata = {
      clipsGenerated: clipCount,
      totalRenderTime: '12m 34s',
      averageScore: 0.89,
      formats: workflow.settings.targetFormats
    }
  }

  private async handleReview(step: WorkflowStep, workflow: Workflow): Promise<void> {
    // Auto-approve high-scoring clips, flag others for review
    await this.sleep(1000)

    step.metadata = {
      autoApproved: 7,
      needsReview: 3,
      qualityScore: 0.91,
      flaggedIssues: ['background_noise_clip_3', 'low_engagement_clip_8']
    }
  }

  private async handlePublish(step: WorkflowStep, workflow: Workflow): Promise<void> {
    // Simulate publishing to social platforms
    for (let i = 0; i <= 100; i += 20) {
      step.progress = i
      await this.sleep(800)
    }

    step.metadata = {
      published: true,
      platforms: ['linkedin', 'youtube_shorts'],
      scheduledPosts: 5,
      estimatedReach: '2.3K - 5.1K views'
    }
  }

  // Utility methods
  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  getWorkflow(id: string): Workflow | undefined {
    return this.workflows.get(id)
  }

  getAllWorkflows(): Workflow[] {
    return Array.from(this.workflows.values())
  }

  getWorkflowsByStatus(status: Workflow['status']): Workflow[] {
    return Array.from(this.workflows.values()).filter(wf => wf.status === status)
  }

  cancelWorkflow(id: string): boolean {
    const workflow = this.workflows.get(id)
    if (!workflow || workflow.status === 'completed') {
      return false
    }

    workflow.status = 'cancelled'
    workflow.updatedAt = new Date()
    return true
  }
}

// Export singleton instance
export const workflowOrchestrator = new WorkflowOrchestrator()