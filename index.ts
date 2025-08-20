export type Allergen = 'peanut' | 'tree_nut' | 'dairy' | 'egg' | 'gluten' | 'shellfish' | 'sesame' | 'soy'

export interface AllergenProfile {
  id: string
  name: string
  allergens: Allergen[]
  notes?: string
  updatedAt: string
}

// Keep Profile as alias for backward compatibility
export type Profile = AllergenProfile

export interface MenuItem {
  id: string
  name: string
  description?: string
  text?: string
  raw?: string
}

export interface ScanFinding {
  itemId: string
  label: ScanLabel
  reasons: AllergenMatch[]
}

export interface AllergenMatch {
  allergen: Allergen
  phrase: string
  confidence: 'low' | 'high'
  context?: string
}

export type ScanLabel = 'safe' | 'warning' | 'danger' | 'caution' | 'avoid'

export interface AppState {
  profiles: AllergenProfile[]
  activeProfileId: string | null
  menuItems: MenuItem[]
  scanFindings: ScanFinding[]
  isScanning: boolean
}
