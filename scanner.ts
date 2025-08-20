import { v4 as uuidv4 } from 'uuid'
import { AllergenProfile, MenuItem, ScanFinding, ScanLabel } from '../types'
import { detectAllergens } from './allergenDetector'

class ScannerService {
  private parseMenuItems(text: string): MenuItem[] {
    const lines = text.split('\n').filter(line => line.trim().length > 0)
    
    return lines.map(line => {
      const trimmed = line.trim()
      const match = trimmed.match(/^([^-:]+)(?:[-:](.+))?/)
      
      return {
        id: uuidv4(),
        name: match?.[1]?.trim() || trimmed,
        description: match?.[2]?.trim(),
        raw: trimmed
      }
    })
  }

  private determineScanLabel(reasons: ScanFinding['reasons']): ScanLabel {
    if (reasons.length === 0) return 'safe'
    
    const hasHighConfidence = reasons.some(r => r.confidence === 'high')
    return hasHighConfidence ? 'danger' : 'warning'
  }

  scan(menuText: string, profile: AllergenProfile) {
    const menuItems = this.parseMenuItems(menuText)
    const findings: ScanFinding[] = []

    for (const item of menuItems) {
      const fullText = `${item.name} ${item.description || ''} ${item.raw || ''}`
      
      // Use the enhanced allergen detector
      const allergenMatches = detectAllergens(fullText, profile.allergens)
      const label = this.determineScanLabel(allergenMatches)

      findings.push({
        itemId: item.id,
        label,
        reasons: allergenMatches
      })
    }

    return { menuItems, findings }
  }
}

export const scanner = new ScannerService()

export const parseMenuText = (text: string): MenuItem[] => {
  return new ScannerService()['parseMenuItems'](text)
}

export const analyzeMenuForAllergens = (menuItems: MenuItem[], profile: AllergenProfile): ScanFinding[] => {
  return scanner.scan(menuItems.map(item => `${item.name} ${item.description || ''}`).join('\n'), profile).findings
}

export const parseMenuFromHTML = (html: string): MenuItem[] => {
  const div = document.createElement('div')
  div.innerHTML = html
  const items = Array.from(div.querySelectorAll('.menu-item, li')).map(el => ({
    id: uuidv4(),
    name: el.querySelector('.name')?.textContent || el.textContent || 'Unnamed',
    description: el.querySelector('.description')?.textContent || '',
  }))
  return items
}
