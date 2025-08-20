import React, { useState } from 'react'
import { useStore } from '../store/useStore'

interface QRScannerProps {
  onClose: () => void
  onScanComplete: (data: string) => void
}

const QRScanner: React.FC<QRScannerProps> = ({ onClose, onScanComplete }) => {
  const { scanMenu } = useStore()
  const [isScanning, setIsScanning] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleManualInput = async () => {
    const input = prompt('Enter menu text or URL:')
    if (input && !isScanning) {
      setIsScanning(true)
      
      try {
        await scanMenu(input)
        onScanComplete(input)
        onClose()
      } catch (err) {
        setError('Failed to process input data')
        console.error('Manual input error:', err)
      } finally {
        setIsScanning(false)
      }
    }
  }

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '16px',
        padding: '24px',
        maxWidth: '400px',
        width: '90%',
        textAlign: 'center'
      }}>
        <h3 style={{
          fontSize: '20px',
          fontWeight: '600',
          marginBottom: '16px',
          fontFamily: 'Fredoka, sans-serif'
        }}>
          Scan QR Code
        </h3>
        
        {error ? (
          <div style={{
            padding: '16px',
            backgroundColor: '#fee',
            color: '#e74c3c',
            borderRadius: '8px',
            marginBottom: '16px'
          }}>
            {error}
          </div>
        ) : (
          <div style={{
            width: '100%',
            height: '300px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px',
            flexDirection: 'column',
            gap: '16px'
          }}>
            <p style={{ color: '#636e72' }}>QR Scanner not yet implemented</p>
            <button
              onClick={handleManualInput}
              disabled={isScanning}
              style={{
                padding: '12px 24px',
                backgroundColor: '#00d084',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontWeight: '600',
                cursor: isScanning ? 'not-allowed' : 'pointer',
                opacity: isScanning ? 0.6 : 1
              }}
            >
              {isScanning ? 'Processing...' : 'Manual Input Instead'}
            </button>
          </div>
        )}
        
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <button
            onClick={onClose}
            style={{
              padding: '12px 24px',
              backgroundColor: '#f0f0f0',
              color: '#636e72',
              border: 'none',
              borderRadius: '8px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}

export default QRScanner
