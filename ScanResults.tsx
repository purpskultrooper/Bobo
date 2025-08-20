import React from 'react'
import { useStore } from '../store/useStore'

const ScanResults = () => {
  const { menuItems, scanFindings } = useStore()

  return (
    <div style={{ padding: '20px' }}>
      <h3>Scan Results</h3>
      {menuItems.length === 0 ? (
        <p>No scan results yet. Scan a menu to see results here.</p>
      ) : (
        <div>
          <p>Found {menuItems.length} menu items</p>
          <p>Found {scanFindings.length} allergen warnings</p>
        </div>
      )}
    </div>
  )
}

export default ScanResults
