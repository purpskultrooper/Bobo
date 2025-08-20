import { create } from 'zustand'
import { v4 as uuidv4 } from 'uuid'
import { AllergenProfile, AppState, Allergen } from '../types'
import { storage } from '../services/storage'
import { scanner } from '../services/scanner'

interface StoreActions {
  // Profile management
  createProfile: (name: string, allergens: Allergen[], notes?: string) => Promise<void>
  updateProfile: (id: string, updates: Partial<AllergenProfile>) => Promise<void>
  deleteProfile: (id: string) => Promise<void>
  setActiveProfile: (id: string | null) => Promise<void>
  
  // Menu scanning
  scanMenu: (menuText: string) => Promise<void>
  clearResults: () => void
  
  // Data persistence
  loadData: () => Promise<void>
  saveData: () => Promise<void>
}

interface StoreGetters {
  activeProfile: AllergenProfile | null
}

type Store = AppState & StoreActions & StoreGetters

export const useStore = create<Store>((set, get) => ({
  // Initial state
  profiles: [],
  activeProfileId: null,
  menuItems: [],
  scanFindings: [],
  isScanning: false,

  // Computed properties
  get activeProfile() {
    const { profiles, activeProfileId } = get()
    return profiles.find(p => p.id === activeProfileId) || null
  },

  // Profile management
  createProfile: async (name: string, allergens: Allergen[], notes?: string) => {
    const profile: AllergenProfile = {
      id: uuidv4(),
      name,
      allergens,
      notes,
      updatedAt: new Date().toISOString()
    }
    
    const newProfiles = [...get().profiles, profile]
    set({ profiles: newProfiles })
    await storage.saveProfiles(newProfiles)
  },

  updateProfile: async (id: string, updates: Partial<AllergenProfile>) => {
    const profiles = get().profiles.map(p => 
      p.id === id 
        ? { ...p, ...updates, updatedAt: new Date().toISOString() }
        : p
    )
    set({ profiles })
    await storage.saveProfiles(profiles)
  },

  deleteProfile: async (id: string) => {
    const profiles = get().profiles.filter(p => p.id !== id)
    const activeProfileId = get().activeProfileId === id ? null : get().activeProfileId
    set({ profiles, activeProfileId })
    await storage.saveProfiles(profiles)
    await storage.saveActiveProfile(activeProfileId)
  },

  setActiveProfile: async (id: string | null) => {
    set({ activeProfileId: id })
    await storage.saveActiveProfile(id)
  },

  // Menu scanning
  scanMenu: async (menuText: string) => {
    const { activeProfileId, profiles } = get()
    if (!activeProfileId) return
    const activeProfile = profiles.find(p => p.id === activeProfileId)
    if (!activeProfile) return
    
    set({ isScanning: true })
    
    try {
      const { menuItems, findings } = scanner.scan(menuText, activeProfile)
      set({ 
        menuItems, 
        scanFindings: findings,
        isScanning: false 
      })
      
      await storage.saveLastScan({ menuItems, findings })
    } catch (error) {
      console.error('Scanning error:', error)
      set({ isScanning: false })
    }
  },

  clearResults: () => {
    set({ menuItems: [], scanFindings: [] })
  },

  // Data persistence
  loadData: async () => {
    try {
      const [profiles, activeProfileId, lastScan] = await Promise.all([
        storage.loadProfiles(),
        storage.loadActiveProfile(),
        storage.loadLastScan()
      ])
      
      set({
        profiles: profiles || [],
        activeProfileId,
        menuItems: lastScan?.menuItems || [],
        scanFindings: lastScan?.findings || []
      })
    } catch (error) {
      console.error('Loading data error:', error)
    }
  },

  saveData: async () => {
    const { profiles, activeProfileId, menuItems, scanFindings } = get()
    await Promise.all([
      storage.saveProfiles(profiles),
      storage.saveActiveProfile(activeProfileId),
      storage.saveLastScan({ menuItems, findings: scanFindings })
    ])
  }
}))
