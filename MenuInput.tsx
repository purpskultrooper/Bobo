import React, { useState, useRef } from 'react'
import { useStore } from '../store/useStore'

interface MenuInputProps {
  onScanComplete?: () => void
}

const MenuInput: React.FC<MenuInputProps> = ({ onScanComplete }) => {
  const { scanMenu, isScanning, activeProfile } = useStore()
  const [menuText, setMenuText] = useState('')
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleScan = async () => {
    if (!menuText.trim() || !activeProfile) return
    
    try {
      await scanMenu(menuText.trim())
      onScanComplete?.()
    } catch (error) {
      console.error('Scan error:', error)
    }
  }

  const handleFileUpload = async (file: File) => {
    if (!file) return

    try {
      const text = await file.text()
      setMenuText(text)
    } catch (error) {
      console.error('File reading error:', error)
    }
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0])
    }
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileUpload(e.target.files[0])
    }
  }

  return (
    <div style={{ 
      padding: '0 24px',
      marginBottom: '32px'
    }}>
      {/* Header */}
      <div style={{ marginBottom: '32px', textAlign: 'center' }}>
        <h2 style={{
          fontSize: '28px',
          fontWeight: '700',
          color: '#2d3436',
          marginBottom: '12px',
          fontFamily: 'Fredoka, sans-serif'
        }}>
          Scan Menu for Allergens
        </h2>
        <p style={{
          fontSize: '16px',
          color: '#636e72',
          fontWeight: '500'
        }}>
          {activeProfile 
            ? `Scanning for ${activeProfile.name}'s allergens`
            : 'Please select a profile first'
          }
        </p>
      </div>

      {/* File Upload Area */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        style={{
          border: dragActive 
            ? '3px dashed #667eea' 
            : '2px dashed #e0e0e0',
          borderRadius: '24px',
          padding: '40px',
          textAlign: 'center',
          marginBottom: '24px',
          background: dragActive 
            ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.05), rgba(118, 75, 162, 0.05))'
            : '#f8f9fa',
          transition: 'all 0.3s ease',
          cursor: 'pointer',
          position: 'relative',
          overflow: 'hidden'
        }}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".txt,.pdf,.doc,.docx"
          onChange={handleFileInputChange}
          style={{ display: 'none' }}
        />
        
        <div style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: dragActive 
            ? 'linear-gradient(135deg, #667eea, #764ba2)'
            : 'linear-gradient(135deg, #e0e0e0, #c0c0c0)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 20px',
          transition: 'all 0.3s ease'
        }}>
          <svg 
            width="32" 
            height="32" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke={dragActive ? 'white' : '#636e72'} 
            strokeWidth="2"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14,2 14,8 20,8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10,9 9,9 8,9"></polyline>
          </svg>
        </div>
        
        <h3 style={{
          fontSize: '20px',
          fontWeight: '600',
          color: dragActive ? '#667eea' : '#2d3436',
          marginBottom: '8px',
          fontFamily: 'Fredoka, sans-serif'
        }}>
          {dragActive ? 'Drop your file here' : 'Upload Menu File'}
        </h3>
        
        <p style={{
          fontSize: '14px',
          color: '#636e72',
          marginBottom: '16px'
        }}>
          Drag & drop a menu file or click to browse
        </p>
        
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '8px',
          flexWrap: 'wrap'
        }}>
          {['.txt', '.pdf', '.doc', '.docx'].map((ext) => (
            <span
              key={ext}
              style={{
                background: 'white',
                border: '1px solid #e0e0e0',
                borderRadius: '8px',
                padding: '4px 8px',
                fontSize: '12px',
                color: '#636e72',
                fontWeight: '500'
              }}
            >
              {ext}
            </span>
          ))}
        </div>
      </div>

      {/* Text Input Area */}
      <div style={{
        background: 'white',
        borderRadius: '24px',
        padding: '32px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
        border: '1px solid #f0f0f0',
        marginBottom: '24px'
      }}>
        <label style={{
          display: 'block',
          fontSize: '18px',
          fontWeight: '600',
          color: '#2d3436',
          marginBottom: '16px',
          fontFamily: 'Fredoka, sans-serif'
        }}>
          Or Paste Menu Text
        </label>
        
        <textarea
          value={menuText}
          onChange={(e) => setMenuText(e.target.value)}
          placeholder="Paste your menu text here... Include dish names, ingredients, and descriptions."
          style={{
            width: '100%',
            minHeight: '200px',
            padding: '20px',
            border: '2px solid #f0f0f0',
            borderRadius: '16px',
            fontSize: '16px',
            fontFamily: 'system-ui, -apple-system, sans-serif',
            background: '#f8f9fa',
            outline: 'none',
            transition: 'all 0.3s ease',
            resize: 'vertical'
          }}
          onFocus={(e) => {
            e.target.style.borderColor = '#667eea';
            e.target.style.boxShadow = '0 0 0 4px rgba(102, 126, 234, 0.1)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = '#f0f0f0';
            e.target.style.boxShadow = 'none';
          }}
        />
        
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '16px'
        }}>
          <span style={{
            fontSize: '14px',
            color: '#636e72'
          }}>
            {menuText.length} characters
          </span>
          
          <button
            onClick={() => setMenuText('')}
            disabled={!menuText.trim()}
            style={{
              background: 'transparent',
              color: '#636e72',
              border: '1px solid #e0e0e0',
              borderRadius: '8px',
              padding: '8px 16px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: menuText.trim() ? 'pointer' : 'not-allowed',
              opacity: menuText.trim() ? 1 : 0.5,
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              if (menuText.trim()) {
                e.currentTarget.style.borderColor = '#636e72';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#e0e0e0';
            }}
          >
            Clear
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{
        display: 'flex',
        gap: '16px',
        justifyContent: 'center'
      }}>
        {/* QR Scanner Button */}
        <button
          disabled={!activeProfile}
          style={{
            background: activeProfile 
              ? 'linear-gradient(135deg, #ff6b6b, #ee5a52)' 
              : '#f0f0f0',
            color: activeProfile ? 'white' : '#636e72',
            border: 'none',
            borderRadius: '20px',
            padding: '20px 32px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: activeProfile ? 'pointer' : 'not-allowed',
            fontFamily: 'Fredoka, sans-serif',
            transition: 'all 0.3s ease',
            boxShadow: activeProfile 
              ? '0 8px 24px rgba(255, 107, 107, 0.3)' 
              : 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            minWidth: '160px',
            justifyContent: 'center'
          }}
          onMouseEnter={(e) => {
            if (activeProfile) {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 12px 32px rgba(255, 107, 107, 0.4)';
            }
          }}
          onMouseLeave={(e) => {
            if (activeProfile) {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(255, 107, 107, 0.3)';
            }
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <path d="M7 7h3v3H7zM14 7h3v3h-3zM7 14h3v3H7z"></path>
          </svg>
          Scan QR Code
        </button>

        {/* Main Scan Button */}
        <button
          onClick={handleScan}
          disabled={!menuText.trim() || !activeProfile || isScanning}
          style={{
            background: menuText.trim() && activeProfile && !isScanning
              ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
              : '#f0f0f0',
            color: menuText.trim() && activeProfile && !isScanning
              ? 'white' 
              : '#636e72',
            border: 'none',
            borderRadius: '20px',
            padding: '20px 40px',
            fontSize: '18px',
            fontWeight: '600',
            cursor: menuText.trim() && activeProfile && !isScanning
              ? 'pointer' 
              : 'not-allowed',
            fontFamily: 'Fredoka, sans-serif',
            transition: 'all 0.3s ease',
            boxShadow: menuText.trim() && activeProfile && !isScanning
              ? '0 12px 32px rgba(102, 126, 234, 0.3)' 
              : 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            minWidth: '200px',
            justifyContent: 'center',
            position: 'relative'
          }}
          onMouseEnter={(e) => {
            if (menuText.trim() && activeProfile && !isScanning) {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = '0 20px 48px rgba(102, 126, 234, 0.4)';
            }
          }}
          onMouseLeave={(e) => {
            if (menuText.trim() && activeProfile && !isScanning) {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 12px 32px rgba(102, 126, 234, 0.3)';
            }
          }}
        >
          {isScanning ? (
            <>
              <div style={{
                width: '20px',
                height: '20px',
                border: '2px solid transparent',
                borderTop: '2px solid currentColor',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }} />
              Analyzing Menu...
            </>
          ) : (
            <>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="M21 21l-4.35-4.35"></path>
              </svg>
              Scan for Allergens
            </>
          )}
        </button>
      </div>

      {/* Status Messages */}
      {!activeProfile && (
        <div style={{
          background: 'linear-gradient(135deg, #ffeaa7, #fdcb6e)',
          border: '1px solid #e17055',
          borderRadius: '16px',
          padding: '20px',
          marginTop: '24px',
          textAlign: 'center'
        }}>
          <p style={{
            fontSize: '16px',
            fontWeight: '600',
            color: '#2d3436',
            margin: 0,
            fontFamily: 'Fredoka, sans-serif'
          }}>
            Please create or select a profile before scanning
          </p>
        </div>
      )}
    </div>
  )
}

export default MenuInput
