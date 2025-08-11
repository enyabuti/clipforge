'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@clipforge/ui'
import { cn } from '@clipforge/ui'
import {
  LayoutDashboard,
  Upload,
  Zap,
  Palette,
  Play,
  ImageIcon,
  Share2,
  Calendar,
  Settings,
  Sparkles,
  Menu,
  X
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Upload', href: '/upload', icon: Upload },
  { name: 'Highlights', href: '/highlights', icon: Zap },
  { name: 'Brand Kit', href: '/brand-kit', icon: Palette },
  { name: 'Renders', href: '/renders', icon: Play },
  { name: 'Thumbnails', href: '/thumbnails', icon: ImageIcon },
  { name: 'Review', href: '/review', icon: Share2 },
  { name: 'Schedule', href: '/schedule', icon: Calendar },
]

export default function Navigation() {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <>
      {/* Desktop Sidebar */}
      <nav className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:border-r lg:border-border/50 lg:bg-card/30 lg:backdrop-blur-xl">
        <div className="flex h-16 items-center gap-x-3 px-6 border-b border-border/50">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-slate-blue-500 via-slate-blue-600 to-emerald-500 shadow-lg">
            <Sparkles className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-foreground via-foreground to-foreground/70 bg-clip-text">
              ClipForge
            </h1>
            <p className="text-xs text-muted-foreground">AI Video Studio</p>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-y-7 overflow-y-auto px-6 py-6">
          <nav className="flex flex-1 flex-col">
            <ul role="list" className="flex flex-1 flex-col gap-y-1">
              {navigation.map((item) => {
                const isActive = pathname === item.href
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={cn(
                        'group flex gap-x-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
                        isActive
                          ? 'bg-slate-blue-500/10 text-slate-blue-600 shadow-lg border border-slate-blue-500/20'
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                      )}
                    >
                      <item.icon
                        className={cn(
                          'h-5 w-5 shrink-0 transition-colors',
                          isActive ? 'text-slate-blue-600' : 'text-muted-foreground group-hover:text-foreground'
                        )}
                      />
                      {item.name}
                      {isActive && (
                        <div className="ml-auto h-2 w-2 rounded-full bg-slate-blue-500 shadow-glow animate-pulse-glow" />
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="mt-auto">
            <Link
              href="/settings"
              className="group flex gap-x-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-all duration-200 hover:text-foreground hover:bg-muted/50"
            >
              <Settings className="h-5 w-5 shrink-0 text-muted-foreground group-hover:text-foreground" />
              Settings
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className="lg:hidden">
        {/* Mobile Header */}
        <div className="flex h-16 items-center justify-between px-4 border-b border-border/50 bg-card/30 backdrop-blur-xl">
          <div className="flex items-center gap-x-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <h1 className="text-lg font-bold">ClipForge</h1>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 top-16 z-50 bg-background/95 backdrop-blur-xl lg:hidden">
            <nav className="grid gap-1 p-4">
              {navigation.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      'flex items-center gap-x-3 rounded-xl px-4 py-3 text-base font-medium transition-all duration-200',
                      isActive
                        ? 'bg-primary/10 text-primary border border-primary/20'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                    )}
                  >
                    <item.icon className="h-6 w-6" />
                    {item.name}
                  </Link>
                )
              })}
              <hr className="my-4 border-border/50" />
              <Link
                href="/settings"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-x-3 rounded-xl px-4 py-3 text-base font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50"
              >
                <Settings className="h-6 w-6" />
                Settings
              </Link>
            </nav>
          </div>
        )}
      </div>
    </>
  )
}