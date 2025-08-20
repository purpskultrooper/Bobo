import React from 'react'
import { Allergen } from '../types'

interface AllergenBadgeProps {
  allergen: Allergen
  phrase: string
  confidence: 'low' | 'high'
}

export const AllergenBadge: React.FC<AllergenBadgeProps> = ({ 
  allergen, 
  phrase, 
  confidence 
}) => {
  return (
    <span className={`allergen-badge ${allergen} ${confidence}`}>
      {phrase} ({confidence})
    </span>
  )
}