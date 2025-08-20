import React from 'react'
import { useStore } from '../store/useStore'

interface ScanResultsModalProps {
  isOpen: boolean
  onClose: () => void
}

const ScanResultsModal: React.FC<ScanResultsModalProps> = ({ isOpen, onClose }) => {
  const { menuItems, scanFindings, activeProfile } = useStore()

  if (!isOpen) return null

  const safeItems = menuItems.filter(item => 
    !scanFindings.some(finding => finding.menuItemId === item.id)
  )
  
  const warningItems = menuItems.filter(item => 
    scanFindings.some(finding => finding.menuItemId === item.id)
  )

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '24px',
        padding: '32px',
        maxWidth: '600px',
        width: '100%',
        maxHeight: '80vh',
        overflow: 'auto',
        position: 'relative',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
      }}>
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: '#f0f0f0',
            border: 'none',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s ease'
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div style={{ marginBottom: '32px', textAlign: 'center' }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: scanFindings.length > 0 
              ? 'linear-gradient(135deg, #ff6b6b, #ee5a52)'
              : 'linear-gradient(135deg, #00d084, #26de81)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px',
            boxShadow: scanFindings.length > 0
              ? '0 8px 24px rgba(255, 107, 107, 0.3)'
              : '0 8px 24px rgba(0, 208, 132, 0.3)'
          }}>
            {scanFindings.length > 0 ? (
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                <line x1="12" y1="9" x2="12" y2="13"></line>
                <line x1="12" y1="17" x2="12.01" y2="17"></line>
              </svg>
            ) : (
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <polyline points="20,6 9,17 4,12"></polyline>
              </svg>
            )}
          </div>
          
          <h2 style={{
            fontSize: '28px',
            fontWeight: '700',
            color: '#2d3436',
            marginBottom: '8px',
            fontFamily: 'Fredoka, sans-serif'
          }}>
            Scan Results
          </h2>
          
          <p style={{
            fontSize: '16px',
            color: '#636e72',
            fontWeight: '500'
          }}>
            {activeProfile ? `Scanned for ${activeProfile.name}'s allergens` : 'Scan complete'}
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '16px',
          marginBottom: '32px'
        }}>
          <div style={{
            background: '#f8f9fa',
            borderRadius: '16px',
            padding: '20px',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '24px',
              fontWeight: '700',
              color: '#2d3436',
              marginBottom: '4px'
            }}>
              {menuItems.length}
            </div>
            <div style={{
              fontSize: '14px',
              color: '#636e72',
              fontWeight: '500'
            }}>
              Total Items
            </div>
          </div>
          
          <div style={{
            background: 'linear-gradient(135deg, rgba(0, 208, 132, 0.1), rgba(38, 222, 129, 0.1))',
            borderRadius: '16px',
            padding: '20px',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '24px',
              fontWeight: '700',
              color: '#00d084',
              marginBottom: '4px'
            }}>
              {safeItems.length}
            </div>
            <div style={{
              fontSize: '14px',
              color: '#636e72',
              fontWeight: '500'
            }}>
              Safe Options
            </div>
          </div>
          
          <div style={{
            background: 'linear-gradient(135deg, rgba(255, 107, 107, 0.1), rgba(238, 90, 82, 0.1))',
            borderRadius: '16px',
            padding: '20px',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '24px',
              fontWeight: '700',
              color: '#ff6b6b',
              marginBottom: '4px'
            }}>
              {warningItems.length}
            </div>
            <div style={{
              fontSize: '14px',
              color: '#636e72',
              fontWeight: '500'
            }}>
              Warnings
            </div>
          </div>
        </div>

        <div style={{ maxHeight: '400px', overflow: 'auto' }}>
          {safeItems.length > 0 && (
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{
                fontSize: '20px',
                fontWeight: '600',
                color: '#00d084',
                marginBottom: '16px',
                fontFamily: 'Fredoka, sans-serif',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20,6 9,17 4,12"></polyline>
                </svg>
                Safe Options ({safeItems.length})
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {safeItems.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      background: 'linear-gradient(135deg, rgba(0, 208, 132, 0.05), rgba(38, 222, 129, 0.05))',
                      border: '1px solid rgba(0, 208, 132, 0.2)',
                      borderRadius: '16px',
                      padding: '16px',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <h4 style={{
                      fontSize: '16px',
                      fontWeight: '600',
                      color: '#2d3436',
                      marginBottom: '4px',
                      fontFamily: 'Fredoka, sans-serif'
                    }}>
                      {item.name}
                    </h4>
                    <p style={{
                      fontSize: '14px',
                      color: '#636e72',
                      margin: 0,
                      lineHeight: 1.4
                    }}>
                      {item.description || 'No allergens detected in this item.'}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {warningItems.length > 0 && (
            <div>
              <h3 style={{
                fontSize: '20px',
                fontWeight: '600',
                color: '#ff6b6b',
                marginBottom: '16px',
                fontFamily: 'Fredoka, sans-serif',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                  <line x1="12" y1="9" x2="12" y2="13"></line>
                  <line x1="12" y1="17" x2="12.01" y2="17"></line>
                </svg>
                Allergen Warnings ({warningItems.length})
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {warningItems.map((item) => {
                  const itemFindings = scanFindings.filter(finding => finding.menuItemId === item.id)
                  
                  return (
                    <div
                      key={item.id}
                      style={{
                        background: 'linear-gradient(135deg, rgba(255, 107, 107, 0.05), rgba(238, 90, 82, 0.05))',
                        border: '1px solid rgba(255, 107, 107, 0.2)',
                        borderRadius: '16px',
                        padding: '16px',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      <h4 style={{
                        fontSize: '16px',
                        fontWeight: '600',
                        color: '#2d3436',
                        marginBottom: '8px',
                        fontFamily: 'Fredoka, sans-serif'
                      }}>
                        {item.name}
                      </h4>
                      
                      <p style={{
                        fontSize: '14px',
                        color: '#636e72',
                        marginBottom: '12px',
                        lineHeight: 1.4
                      }}>
                        {item.description}
                      </p>
                      
                      <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '8px'
                      }}>
                        {itemFindings.map((finding, index) => (
                          <span
                            key={index}
                            style={{
                              background: 'linear-gradient(135deg, #ff6b6b, #ee5a52)',
                              color: 'white',
                              borderRadius: '12px',
                              padding: '6px 12px',
                              fontSize: '12px',
                              fontWeight: '600',
                              fontFamily: 'Fredoka, sans-serif'
                            }}
                          >
                            {finding.allergen.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {menuItems.length === 0 && (
            <div style={{
              textAlign: 'center',
              padding: '40px 20px',
              color: '#636e72'
            }}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{
                margin: '0 auto 16px',
                display: 'block',
                opacity: 0.5
              }}>
                <circle cx="11" cy="11" r="8"></circle>
                <path d="M21 21l-4.35-4.35"></path>
              </svg>
              <p style={{ fontSize: '16px', margin: 0 }}>
                No menu items were found in the scanned text. Try scanning a different menu or check your input.
              </p>
            </div>
          )}
        </div>

        <div style={{
          display: 'flex',
          gap: '16px',
          marginTop: '32px',
          paddingTop: '24px',
          borderTop: '1px solid #f0f0f0'
        }}>
          <button
            onClick={onClose}
            style={{
              flex: 1,
              background: 'white',
              color: '#636e72',
              border: '2px solid #f0f0f0',
              borderRadius: '16px',
              padding: '16px 24px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              fontFamily: 'Fredoka, sans-serif',
              transition: 'all 0.3s ease'
            }}
          >
            Close
          </button>
          
          <button
            onClick={() => {
              navigator.share?.({
                title: 'Allergen Scan Results',
                text: `Found ${safeItems.length} safe options and ${warningItems.length} items with allergen warnings.`
              }).catch(() => {
                console.log('Share not supported');
              });
            }}
            style={{
              flex: 1,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '16px',
              padding: '16px 24px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              fontFamily: 'Fredoka, sans-serif',
              transition: 'all 0.3s ease',
              boxShadow: '0 8px 24px rgba(102, 126, 234, 0.3)'
            }}
          >
            Share Results
          </button>
        </div>
      </div>
    </div>
  )
}

export default ScanResultsModal
