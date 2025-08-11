'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@clipforge/ui'
import { Button } from '@clipforge/ui'
import { Badge } from '@clipforge/ui'
import { sampleData } from '@clipforge/core/src/sample-data'
import { 
  Palette,
  Upload,
  Type,
  Image,
  Save,
  RotateCcw,
  Eye,
  Plus,
  Trash2,
  Settings2,
  Download,
  Copy,
  Check,
  AlertCircle,
  Sparkles,
  Zap
} from 'lucide-react'

interface BrandKit {
  id: string
  name: string
  primaryColor: string
  secondaryColor: string
  accentColor: string
  logoUrl: string
  fonts: {
    heading: string
    body: string
  }
  isActive: boolean
  templates: number
}

export default function BrandKitPage() {
  const [currentKit, setCurrentKit] = useState(sampleData.client.brandKit)
  const [copied, setCopied] = useState<string | null>(null)
  const [previewMode, setPreviewMode] = useState<'light' | 'dark'>('dark')

  const brandKits: BrandKit[] = [
    {
      id: 'kit_001',
      name: 'TechCareer Coach',
      primaryColor: '#3B82F6',
      secondaryColor: '#1D4ED8', 
      accentColor: '#F59E0B',
      logoUrl: '/brand/tech-coach-logo.png',
      fonts: { heading: 'Inter Bold', body: 'Inter Regular' },
      isActive: true,
      templates: 12
    },
    {
      id: 'kit_002',
      name: 'Corporate Training',
      primaryColor: '#059669',
      secondaryColor: '#047857',
      accentColor: '#DC2626',
      logoUrl: '/brand/corporate-logo.png',
      fonts: { heading: 'Roboto Bold', body: 'Roboto Regular' },
      isActive: false,
      templates: 8
    },
    {
      id: 'kit_003',
      name: 'Startup Hustle',
      primaryColor: '#7C3AED',
      secondaryColor: '#5B21B6',
      accentColor: '#F97316',
      logoUrl: '/brand/startup-logo.png',
      fonts: { heading: 'Poppins Bold', body: 'Poppins Regular' },
      isActive: false,
      templates: 15
    }
  ]

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text)
    setCopied(type)
    setTimeout(() => setCopied(null), 2000)
  }

  const ColorPicker = ({ label, value, onChange }: { label: string, value: string, onChange: (color: string) => void }) => (
    <div className="space-y-2">
      <label className="text-sm font-medium text-muted-foreground">{label}</label>
      <div className="flex items-center gap-3">
        <div 
          className="w-12 h-12 rounded-lg border-2 border-border/50 cursor-pointer hover:scale-105 transition-transform"
          style={{ backgroundColor: value }}
          onClick={() => document.getElementById(`color-${label}`)?.click()}
        />
        <div className="flex-1">
          <input
            id={`color-${label}`}
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="sr-only"
          />
          <div className="flex items-center gap-2">
            <code className="px-2 py-1 bg-muted/30 rounded text-xs font-mono">{value}</code>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => copyToClipboard(value, label)}
              className="h-7 px-2"
            >
              {copied === label ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="border-b border-border/50 bg-card/20 backdrop-blur-xl">
        <div className="p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
                Brand Kit
              </h1>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20">
                <Palette className="h-4 w-4 text-accent" />
                <span className="text-xs font-medium text-accent">Design System</span>
              </div>
            </div>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Maintain consistent visual identity across all your clips with custom colors, fonts, and templates.
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 lg:p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Brand Kit Selection */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">Your Brand Kits</h2>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Create New Kit
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {brandKits.map((kit) => (
                <Card 
                  key={kit.id}
                  className={`cursor-pointer transition-all duration-200 border-border/50 ${
                    kit.isActive ? 'ring-2 ring-primary/50 bg-primary/5' : 'hover:bg-card/80'
                  }`}
                  onClick={() => setCurrentKit(kit)}
                >
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold">{kit.name}</h3>
                      {kit.isActive && (
                        <Badge variant="success" className="gap-1">
                          <Check className="h-3 w-3" />
                          Active
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full" style={{ backgroundColor: kit.primaryColor }} />
                      <div className="w-6 h-6 rounded-full" style={{ backgroundColor: kit.secondaryColor }} />
                      <div className="w-6 h-6 rounded-full" style={{ backgroundColor: kit.accentColor }} />
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>{kit.templates} templates</span>
                      <span>{kit.fonts.heading}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Brand Kit Editor */}
            <div className="space-y-6">
              <Card className="border-border/50 bg-gradient-to-br from-card to-card/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings2 className="h-5 w-5" />
                    Customize Brand Kit
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  
                  {/* Logo Upload */}
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-muted-foreground">Logo</label>
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 bg-muted/30 rounded-lg flex items-center justify-center border border-border/50">
                        <Image className="h-8 w-8 text-muted-foreground" />
                      </div>
                      <div className="space-y-2">
                        <Button variant="outline" className="gap-2">
                          <Upload className="h-4 w-4" />
                          Upload Logo
                        </Button>
                        <p className="text-xs text-muted-foreground">PNG, SVG recommended • Max 2MB</p>
                      </div>
                    </div>
                  </div>

                  {/* Color Palette */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Color Palette</h3>
                    <div className="space-y-4">
                      <ColorPicker 
                        label="Primary" 
                        value={currentKit.primaryColor} 
                        onChange={(color) => setCurrentKit({...currentKit, primaryColor: color})}
                      />
                      <ColorPicker 
                        label="Secondary" 
                        value={currentKit.secondaryColor} 
                        onChange={(color) => setCurrentKit({...currentKit, secondaryColor: color})}
                      />
                      <ColorPicker 
                        label="Accent" 
                        value={currentKit.accentColor} 
                        onChange={(color) => setCurrentKit({...currentKit, accentColor: color})}
                      />
                    </div>
                  </div>

                  {/* Typography */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Typography</h3>
                    <div className="grid grid-cols-1 gap-4">
                      <div>
                        <label className="text-sm font-medium text-muted-foreground mb-2 block">Heading Font</label>
                        <select 
                          className="w-full px-3 py-2 bg-background border border-border rounded-lg focus-ring"
                          value={currentKit.fonts.heading}
                          onChange={(e) => setCurrentKit({
                            ...currentKit, 
                            fonts: {...currentKit.fonts, heading: e.target.value}
                          })}
                        >
                          <option value="Inter Bold">Inter Bold</option>
                          <option value="Roboto Bold">Roboto Bold</option>
                          <option value="Poppins Bold">Poppins Bold</option>
                          <option value="Montserrat Bold">Montserrat Bold</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="text-sm font-medium text-muted-foreground mb-2 block">Body Font</label>
                        <select 
                          className="w-full px-3 py-2 bg-background border border-border rounded-lg focus-ring"
                          value={currentKit.fonts.body}
                          onChange={(e) => setCurrentKit({
                            ...currentKit, 
                            fonts: {...currentKit.fonts, body: e.target.value}
                          })}
                        >
                          <option value="Inter Regular">Inter Regular</option>
                          <option value="Roboto Regular">Roboto Regular</option>
                          <option value="Poppins Regular">Poppins Regular</option>
                          <option value="Montserrat Regular">Montserrat Regular</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4">
                    <Button className="flex-1 gap-2">
                      <Save className="h-4 w-4" />
                      Save Changes
                    </Button>
                    <Button variant="outline" className="gap-2">
                      <RotateCcw className="h-4 w-4" />
                      Reset
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Preview Panel */}
            <div className="space-y-6">
              <Card className="border-border/50 bg-gradient-to-br from-card to-card/30">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Eye className="h-5 w-5" />
                      Live Preview
                    </div>
                    <div className="flex gap-1">
                      <Button 
                        variant={previewMode === 'light' ? 'default' : 'outline'} 
                        size="sm"
                        onClick={() => setPreviewMode('light')}
                      >
                        Light
                      </Button>
                      <Button 
                        variant={previewMode === 'dark' ? 'default' : 'outline'} 
                        size="sm"
                        onClick={() => setPreviewMode('dark')}
                      >
                        Dark
                      </Button>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Sample Clip Preview */}
                  <div 
                    className={`aspect-[9/16] rounded-lg border-2 border-dashed border-border/50 p-6 flex flex-col justify-between ${
                      previewMode === 'light' ? 'bg-white text-black' : 'bg-gray-900 text-white'
                    }`}
                    style={{ maxHeight: '400px' }}
                  >
                    <div className="space-y-3">
                      <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: currentKit.primaryColor }}>
                        <Sparkles className="h-6 w-6 text-white" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-bold text-lg" style={{ fontFamily: currentKit.fonts.heading }}>
                          How I Increased My Salary by $25K
                        </h3>
                        <p className="text-sm opacity-80" style={{ fontFamily: currentKit.fonts.body }}>
                          The negotiation script that changed everything
                        </p>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="h-1 rounded-full" style={{ backgroundColor: currentKit.secondaryColor }} />
                      <div 
                        className="px-3 py-2 rounded-full text-sm font-medium text-center"
                        style={{ backgroundColor: currentKit.accentColor, color: '#000' }}
                      >
                        Watch the Full Strategy →
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <div className="text-xs text-green-300">
                        <p className="font-medium mb-1">Brand consistency maintained</p>
                        <p>Colors, fonts, and spacing match your brand guidelines</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Template Gallery */}
              <Card className="border-border/50 bg-gradient-to-br from-card to-card/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5" />
                    Template Gallery
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {['Insight Hook', 'Story Opener', 'Question Hook', 'Tip Reveal'].map((template, i) => (
                      <div key={i} className="aspect-video bg-muted/30 rounded-lg p-3 flex items-center justify-center border border-border/50 hover:bg-muted/50 transition-colors cursor-pointer">
                        <span className="text-xs font-medium text-center">{template}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button variant="outline" className="w-full mt-4 gap-2">
                    <Download className="h-4 w-4" />
                    Export All Templates
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}