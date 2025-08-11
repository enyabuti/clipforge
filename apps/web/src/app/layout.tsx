import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import Navigation from '../components/navigation'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
})

export const metadata: Metadata = {
  title: 'ClipForge - MCP-Powered Video Repurposing Studio',
  description: 'Turn long videos into high-retention clips with branded captions and thumbnails',
  keywords: 'video editing, content repurposing, clips, youtube, social media, automation',
  authors: [{ name: 'ClipForge Team' }],
  creator: 'ClipForge',
  publisher: 'ClipForge',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  themeColor: '#6366F1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans min-h-screen bg-background text-foreground antialiased`}>
        <div className="relative min-h-screen">
          {/* Enhanced background with grid and gradient orbs */}
          <div className="fixed inset-0 overflow-hidden pointer-events-none">
            {/* Grid pattern */}
            <div 
              className="absolute inset-0 opacity-[0.02]"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(99, 102, 241, 0.15) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(99, 102, 241, 0.15) 1px, transparent 1px)
                `,
                backgroundSize: '50px 50px'
              }}
            />
            
            {/* Gradient orbs */}
            <div className="absolute top-0 right-1/4 w-[800px] h-[800px] bg-gradient-radial from-slate-blue-500/12 via-slate-blue-500/3 to-transparent rounded-full blur-3xl animate-float" />
            <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-gradient-radial from-emerald-500/10 via-emerald-500/3 to-transparent rounded-full blur-3xl animate-float-delayed" />
            <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-gradient-radial from-slate-blue-400/8 via-amber-400/4 to-transparent rounded-full blur-3xl animate-pulse" />
            
            {/* Scanning line effect */}
            <div className="absolute inset-0">
              <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-slate-blue-500/30 to-transparent animate-pulse" />
            </div>
          </div>
          
          {/* Navigation */}
          <Navigation />
          
          {/* Main content with proper spacing for navigation */}
          <div className="lg:pl-64">
            <main className="relative z-10">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  )
}