"use client"

import { useEffect } from "react"
import { usePalette } from "@/contexts/palette-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"

export function ComponentGallery() {
  const { activePalette } = usePalette()

  useEffect(() => {
    if (activePalette) {
      const root = document.documentElement
      const p = activePalette.palette

      // Map palette steps to semantic color tokens
      root.style.setProperty("--preview-primary", p[500] || "#000")
      root.style.setProperty("--preview-primary-foreground", p[50] || "#fff")
      root.style.setProperty("--preview-secondary", p[100] || "#eee")
      root.style.setProperty("--preview-secondary-foreground", p[700] || "#333")
      root.style.setProperty("--preview-muted", p[100] || "#f5f5f5")
      root.style.setProperty("--preview-muted-foreground", p[500] || "#666")
      root.style.setProperty("--preview-accent", p[200] || "#ddd")
      root.style.setProperty("--preview-accent-foreground", p[800] || "#222")
      root.style.setProperty("--preview-border", p[200] || "#ddd")
      root.style.setProperty("--preview-ring", p[500] || "#000")
      root.style.setProperty("--preview-card", p[50] || "#fff")
      root.style.setProperty("--preview-card-foreground", p[800] || "#111")
    } else {
      // Reset to default
      const root = document.documentElement
      const defaults = {
        "--preview-primary": "",
        "--preview-primary-foreground": "",
        "--preview-secondary": "",
        "--preview-secondary-foreground": "",
        "--preview-muted": "",
        "--preview-muted-foreground": "",
        "--preview-accent": "",
        "--preview-accent-foreground": "",
        "--preview-border": "",
        "--preview-ring": "",
        "--preview-card": "",
        "--preview-card-foreground": "",
      }
      Object.entries(defaults).forEach(([key, value]) => {
        root.style.setProperty(key, value)
      })
    }
  }, [activePalette])

  if (!activePalette) {
    return (
      <Card className="w-full">
        <CardContent className="pt-6">
          <p className="text-muted-foreground text-center">
            Select a palette to preview components
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Component Preview</CardTitle>
        <CardDescription>
          Previewing with {activePalette.hex}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Buttons */}
          <div className="space-y-3" style={{ "--preview-primary": `var(--preview-primary, var(--primary))` } as React.CSSProperties}>
            <h3 className="text-sm font-semibold">Buttons</h3>
            <div className="flex flex-wrap gap-2">
              <Button className="preview-bg-primary preview-text-primary-foreground">
                Default
              </Button>
              <Button variant="secondary" className="preview-bg-secondary preview-text-secondary-foreground">
                Secondary
              </Button>
              <Button variant="outline" className="preview-border-preview preview-text-preview-secondary-foreground">
                Outline
              </Button>
              <Button variant="ghost" className="preview-bg-accent preview-text-preview-accent-foreground">
                Ghost
              </Button>
            </div>
          </div>

          {/* Inputs */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Inputs</h3>
            <div className="space-y-2">
              <Input
                placeholder="Default input"
                className="preview-border-preview preview-bg-card preview-text-card-foreground"
              />
              <Input
                placeholder="With value"
                defaultValue="Sample text"
                className="preview-border-preview preview-bg-card preview-text-card-foreground"
              />
            </div>
          </div>

          {/* Badges */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Badges</h3>
            <div className="flex flex-wrap gap-2">
              <Badge className="preview-bg-primary preview-text-primary-foreground">Primary</Badge>
              <Badge variant="secondary" className="preview-bg-secondary preview-text-secondary-foreground">
                Secondary
              </Badge>
              <Badge variant="outline" className="preview-border-preview preview-text-card-foreground">
                Outline
              </Badge>
            </div>
          </div>

          {/* Progress */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Progress</h3>
            <div className="space-y-2">
              <Progress value={33} className="preview-bg-muted" />
              <Progress value={66} className="preview-bg-muted" />
              <Progress value={100} className="preview-bg-muted" />
            </div>
          </div>

          {/* Checkbox */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Checkbox</h3>
            <div className="flex flex-wrap gap-4 items-center">
              <Checkbox id="check1" className="preview-border-preview" />
              <label htmlFor="check1" className="text-sm cursor-pointer">
                Option 1
              </label>
              <Checkbox id="check2" checked className="preview-bg-primary preview-border-primary" />
              <label htmlFor="check2" className="text-sm cursor-pointer">
                Option 2 (checked)
              </label>
            </div>
          </div>

          {/* Cards */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Cards</h3>
            <Card className="preview-bg-card preview-border-preview">
              <CardHeader>
                <CardTitle className="preview-text-card-foreground">Card Title</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm preview-text-muted-foreground">
                  This is a card component showing how your palette looks in practice.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold">Tabs</h3>
            <Tabs defaultValue="tab1" className="w-full">
              <TabsList className="preview-bg-muted preview-border-preview">
                <TabsTrigger value="tab1" className="preview-text-card-foreground">
                  Tab 1
                </TabsTrigger>
                <TabsTrigger value="tab2" className="preview-text-card-foreground">
                  Tab 2
                </TabsTrigger>
                <TabsTrigger value="tab3" className="preview-text-card-foreground">
                  Tab 3
                </TabsTrigger>
              </TabsList>
              <TabsContent value="tab1" className="mt-4">
                <Card className="preview-bg-card preview-border-preview">
                  <CardContent className="pt-6">
                    <p className="text-sm preview-text-card-foreground">
                      Content for Tab 1
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Inline styles for preview classes */}
        <style jsx global>{`
          .preview-bg-primary { background-color: var(--preview-primary) !important; }
          .preview-text-primary-foreground { color: var(--preview-primary-foreground) !important; }
          .preview-bg-secondary { background-color: var(--preview-secondary) !important; }
          .preview-text-secondary-foreground { color: var(--preview-secondary-foreground) !important; }
          .preview-bg-muted { background-color: var(--preview-muted) !important; }
          .preview-text-muted-foreground { color: var(--preview-muted-foreground) !important; }
          .preview-bg-accent { background-color: var(--preview-accent) !important; }
          .preview-text-preview-accent-foreground { color: var(--preview-accent-foreground) !important; }
          .preview-border-preview { border-color: var(--preview-border) !important; }
          .preview-bg-card { background-color: var(--preview-card) !important; }
          .preview-text-card-foreground { color: var(--preview-card-foreground) !important; }
        `}</style>
      </CardContent>
    </Card>
  )
}
