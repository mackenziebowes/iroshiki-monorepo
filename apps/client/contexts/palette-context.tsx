"use client"

import React, { createContext, useContext, useState } from "react"

interface Palette {
  id: string
  hex: string
  palette: Record<number, string>
  createdAt: Date
}

interface PaletteContextType {
  palettes: Palette[]
  addPalette: (hex: string, palette: Record<number, string>) => void
  removePalette: (id: string) => void
  getPalette: (id: string) => Palette | undefined
  activePalette: Palette | null
  setActivePalette: (palette: Palette | null) => void
}

const PaletteContext = createContext<PaletteContextType | undefined>(undefined)

export function PaletteProvider({ children }: { children: React.ReactNode }) {
  const [palettes, setPalettes] = useState<Palette[]>([])
  const [activePalette, setActivePalette] = useState<Palette | null>(null)

  const addPalette = (hex: string, palette: Record<number, string>) => {
    const newPalette: Palette = {
      id: crypto.randomUUID(),
      hex,
      palette,
      createdAt: new Date(),
    }
    setPalettes((prev) => [...prev, newPalette])
  }

  const removePalette = (id: string) => {
    setPalettes((prev) => prev.filter((p) => p.id !== id))
    if (activePalette?.id === id) {
      setActivePalette(null)
    }
  }

  const getPalette = (id: string) => {
    return palettes.find((p) => p.id === id)
  }

  return (
    <PaletteContext.Provider
      value={{ palettes, addPalette, removePalette, getPalette, activePalette, setActivePalette }}
    >
      {children}
    </PaletteContext.Provider>
  )
}

export function usePalette() {
  const context = useContext(PaletteContext)
  if (context === undefined) {
    throw new Error("usePalette must be used within a PaletteProvider")
  }
  return context
}
