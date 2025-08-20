import { openDB, DBSchema, IDBPDatabase } from 'idb'
import { AllergenProfile, MenuItem, ScanFinding } from '../types'

interface AllergenDB extends DBSchema {
  profiles: {
    key: string
    value: AllergenProfile
  }
  settings: {
    key: string
    value: any
  }
  scans: {
    key: string
    value: {
      menuItems: MenuItem[]
      findings: ScanFinding[]
      timestamp: string
    }
  }
}

class StorageService {
  private db: IDBPDatabase<AllergenDB> | null = null

  async init() {
    if (this.db) return this.db

    this.db = await openDB<AllergenDB>('allergen-scanner', 1, {
      upgrade(db) {
        db.createObjectStore('profiles', { keyPath: 'id' })
        db.createObjectStore('settings')
        db.createObjectStore('scans')
      }
    })

    return this.db
  }

  async saveProfiles(profiles: AllergenProfile[]) {
    const db = await this.init()
    const tx = db.transaction('profiles', 'readwrite')
    
    // Clear existing profiles
    await tx.store.clear()
    
    // Save all profiles
    await Promise.all(profiles.map(profile => tx.store.put(profile)))
    await tx.done
  }

  async loadProfiles(): Promise<AllergenProfile[]> {
    const db = await this.init()
    return await db.getAll('profiles')
  }

  async saveActiveProfile(profileId: string | null) {
    const db = await this.init()
    await db.put('settings', profileId, 'activeProfile')
  }

  async loadActiveProfile(): Promise<string | null> {
    const db = await this.init()
    return await db.get('settings', 'activeProfile') || null
  }

  async saveLastScan(data: { menuItems: MenuItem[], findings: ScanFinding[] }) {
    const db = await this.init()
    await db.put('scans', {
      ...data,
      timestamp: new Date().toISOString()
    }, 'last')
  }

  async loadLastScan() {
    const db = await this.init()
    return await db.get('scans', 'last')
  }
}

export const storage = new StorageService()