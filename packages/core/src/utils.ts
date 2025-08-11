import { RETRY_CONFIG, QC_THRESHOLDS } from './constants'

export function generateId(): string {
  return `cf_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export function calculateProgress(current: number, total: number): number {
  if (total === 0) return 0
  return Math.min(Math.round((current / total) * 100), 100)
}

export function validateTranscriptConfidence(confidence: number): boolean {
  return confidence >= QC_THRESHOLDS.MIN_TRANSCRIPT_CONFIDENCE
}

export function validateSpeechConfidence(confidence: number): boolean {
  return confidence >= QC_THRESHOLDS.MIN_SPEECH_CONFIDENCE
}

export function validateReframeConfidence(confidence: number): boolean {
  return confidence >= QC_THRESHOLDS.MIN_REFRAME_CONFIDENCE
}

export async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  maxRetries: number = RETRY_CONFIG.MAX_RETRIES
): Promise<T> {
  let lastError: Error
  
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn()
    } catch (error) {
      lastError = error as Error
      
      if (attempt === maxRetries) {
        throw lastError
      }
      
      const delay = Math.min(
        RETRY_CONFIG.BASE_DELAY_MS * Math.pow(2, attempt),
        RETRY_CONFIG.MAX_DELAY_MS
      )
      
      await new Promise(resolve => setTimeout(resolve, delay))
    }
  }
  
  throw lastError!
}

export function extractVideoIdFromUrl(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /youtube\.com\/watch\?.*v=([^&\n?#]+)/,
  ]
  
  for (const pattern of patterns) {
    const match = url.match(pattern)
    if (match) {
      return match[1]
    }
  }
  
  return null
}

export function generateReviewToken(): string {
  return `review_${Date.now()}_${Math.random().toString(36).substr(2, 12)}`
}

export function isExpired(date: Date): boolean {
  return new Date() > date
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date)
  result.setDate(result.getDate() + days)
  return result
}

export function sanitizeFilename(filename: string): string {
  return filename
    .replace(/[^a-zA-Z0-9.-]/g, '_')
    .replace(/_{2,}/g, '_')
    .replace(/^_|_$/g, '')
    .toLowerCase()
}

export function calculateAspectRatio(width: number, height: number): '9:16' | '1:1' | '16:9' {
  const ratio = width / height
  
  if (ratio > 1.5) return '16:9'
  if (ratio < 0.7) return '9:16'
  return '1:1'
}

export function parseTimestamp(timestamp: string): number {
  const parts = timestamp.split(':').map(Number)
  if (parts.length === 2) {
    return parts[0] * 60 + parts[1]
  }
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2]
  }
  return 0
}