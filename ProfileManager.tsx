import React, { useState } from 'react';
import { useStore } from '../store/useStore';

const ProfileManager = () => {
  const { profiles, activeProfile, createProfile, deleteProfile, setActiveProfile } = useStore();
  const [isCreating, setIsCreating] = useState(false);
  const [newProfile, setNewProfile] = useState({
    name: '',
    allergens: [] as string[]
  });
  const [newAllergen, setNewAllergen] = useState('');

  const commonAllergens = [
    'Peanuts', 'Tree Nuts', 'Milk', 'Eggs', 'Fish', 'Shellfish', 
    'Wheat', 'Soy', 'Sesame', 'Gluten', 'Dairy', 'Lactose'
  ];

  const handleCreateProfile = async () => {
    if (newProfile.name.trim() && newProfile.allergens.length > 0) {
      await createProfile(
        newProfile.name, 
        newProfile.allergens.map(name => ({ name, severity: 'high' as const }))
      );
      setNewProfile({ name: '', allergens: [] });
      setIsCreating(false);
    }
  };

  const addAllergenToProfile = (allergen: string) => {
    if (!newProfile.allergens.includes(allergen)) {
      setNewProfile(prev => ({
        ...prev,
        allergens: [...prev.allergens, allergen]
      }));
    }
  };

  const removeAllergenFromProfile = (allergen: string) => {
    setNewProfile(prev => ({
      ...prev,
      allergens: prev.allergens.filter(a => a !== allergen)
    }));
  };

  const addCustomAllergen = () => {
    if (newAllergen.trim() && !newProfile.allergens.includes(newAllergen.trim())) {
      addAllergenToProfile(newAllergen.trim());
      setNewAllergen('');
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <div style={{ 
      marginBottom: '48px',
      padding: '0 24px'
    }}>
      {/* Current Active Profile */}
      {activeProfile && (
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '24px',
          padding: '32px',
          marginBottom: '32px',
          boxShadow: '0 20px 40px rgba(102, 126, 234, 0.15)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Background pattern */}
          <div style={{
            position: 'absolute',
            top: '-50%',
            right: '-20%',
            width: '200px',
            height: '200px',
            background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
            borderRadius: '50%'
          }} />
          
          <div style={{ 
            display: 'flex', 
            alignItems: 'center',
            position: 'relative',
            zIndex: 1
          }}>
            <div style={{
              width: '72px',
              height: '72px',
              borderRadius: '20px',
              background: 'rgba(255, 255, 255, 0.2)',
              backdrop: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '24px',
              fontSize: '24px',
              fontWeight: '700',
              color: 'white',
              border: '2px solid rgba(255, 255, 255, 0.3)'
            }}>
              {getInitials(activeProfile.name)}
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{
                fontSize: '24px',
                fontWeight: '700',
                color: 'white',
                marginBottom: '8px',
                fontFamily: 'Fredoka, sans-serif'
              }}>
                {activeProfile.name}
              </h3>
              <p style={{ 
                fontSize: '16px', 
                color: 'rgba(255, 255, 255, 0.8)',
                fontWeight: '500'
              }}>
                {activeProfile.allergens.length} active allergen{activeProfile.allergens.length !== 1 ? 's' : ''} • Currently Selected
              </p>
            </div>
            <div style={{
              width: '16px',
              height: '16px',
              borderRadius: '50%',
              background: '#00d084',
              border: '3px solid white',
              boxShadow: '0 0 0 3px rgba(0, 208, 132, 0.3)'
            }} />
          </div>
          
          {/* Allergen tags with modern styling */}
          <div style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: '12px',
            marginTop: '24px'
          }}>
            {activeProfile.allergens.map((allergen, index) => (
              <span 
                key={index} 
                style={{
                  background: 'rgba(255, 255, 255, 0.15)',
                  backdropFilter: 'blur(10px)',
                  color: 'white',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '16px',
                  padding: '10px 20px',
                  fontSize: '14px',
                  fontWeight: '600',
                  fontFamily: 'Fredoka, sans-serif'
                }}
              >
                {allergen.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Other Profiles */}
      {profiles.filter(p => p.id !== activeProfile?.id).length > 0 && (
        <div style={{ marginBottom: '32px' }}>
          <h3 style={{ 
            fontSize: '20px', 
            fontWeight: '700', 
            color: '#2d3436', 
            marginBottom: '20px',
            fontFamily: 'Fredoka, sans-serif'
          }}>
            Other Profiles
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {profiles.filter(p => p.id !== activeProfile?.id).map((profile) => (
              <div 
                key={profile.id} 
                style={{
                  background: 'white',
                  borderRadius: '20px',
                  padding: '24px',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
                  border: '1px solid #f0f0f0',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.12)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.08)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '18px',
                    background: 'linear-gradient(135deg, #636e72, #2d3436)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '20px',
                    fontSize: '20px',
                    fontWeight: '700',
                    color: 'white'
                  }}>
                    {getInitials(profile.name)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ 
                      fontSize: '18px', 
                      fontWeight: '600', 
                      color: '#2d3436', 
                      marginBottom: '6px',
                      fontFamily: 'Fredoka, sans-serif'
                    }}>
                      {profile.name}
                    </h4>
                    <p style={{ 
                      fontSize: '14px', 
                      color: '#636e72',
                      fontWeight: '500'
                    }}>
                      {profile.allergens.length} allergen{profile.allergens.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button
                      onClick={() => setActiveProfile(profile.id)}
                      style={{
                        background: 'linear-gradient(135deg, #00d084, #26de81)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '16px',
                        padding: '12px 24px',
                        fontSize: '14px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        boxShadow: '0 4px 16px rgba(0, 208, 132, 0.3)',
                        fontFamily: 'Fredoka, sans-serif'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-1px)';
                        e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 208, 132, 0.4)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 208, 132, 0.3)';
                      }}
                    >
                      Select Profile
                    </button>
                    <button
                      onClick={() => deleteProfile(profile.id)}
                      style={{
                        background: 'linear-gradient(135deg, #ff6b6b, #ee5a52)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '16px',
                        padding: '12px 16px',
                        fontSize: '14px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        boxShadow: '0 4px 16px rgba(255, 107, 107, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-1px)';
                        e.currentTarget.style.boxShadow = '0 8px 24px rgba(255, 107, 107, 0.4)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 4px 16px rgba(255, 107, 107, 0.3)';
                      }}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3,6 5,6 21,6"></polyline>
                        <path d="M19,6v14a2,2,0,0,1-2,2H7a2,2,0,0,1-2-2V6m3,0V4a2,2,0,0,1,2-2h4a2,2,0,0,1,2,2V6"></path>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Create New Profile */}
      {!isCreating ? (
        <button
          onClick={() => setIsCreating(true)}
          style={{
            width: '100%',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none',
            borderRadius: '24px',
            padding: '32px',
            cursor: 'pointer',
            transition: 'all 0.4s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            color: 'white',
            fontSize: '18px',
            fontWeight: '600',
            fontFamily: 'Fredoka, sans-serif',
            boxShadow: '0 12px 32px rgba(102, 126, 234, 0.3)',
            position: 'relative',
            overflow: 'hidden'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-3px)';
            e.currentTarget.style.boxShadow = '0 20px 48px rgba(102, 126, 234, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 12px 32px rgba(102, 126, 234, 0.3)';
          }}
        >
          <div style={{
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </div>
          Create New Profile
        </button>
      ) : (
        <div style={{
          background: 'white',
          borderRadius: '24px',
          padding: '32px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.12)',
          border: '1px solid #f0f0f0'
        }}>
          <h3 style={{ 
            fontSize: '24px', 
            fontWeight: '700', 
            color: '#2d3436', 
            marginBottom: '32px',
            fontFamily: 'Fredoka, sans-serif'
          }}>
            Create New Profile
          </h3>
          
          {/* Name Input */}
          <div style={{ marginBottom: '32px' }}>
            <label style={{ 
              display: 'block', 
              fontSize: '16px', 
              fontWeight: '600', 
              color: '#2d3436', 
              marginBottom: '12px',
              fontFamily: 'Fredoka, sans-serif'
            }}>
              Profile Name
            </label>
            <input
              type="text"
              value={newProfile.name}
              onChange={(e) => setNewProfile(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Enter name..."
              style={{
                width: '100%',
                padding: '16px 20px',
                border: '2px solid #f0f0f0',
                borderRadius: '16px',
                fontSize: '16px',
                fontFamily: 'Fredoka, sans-serif',
                background: '#f8f9fa',
                outline: 'none',
                transition: 'all 0.3s ease'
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
          </div>

          {/* Common Allergens */}
          <div style={{ marginBottom: '32px' }}>
            <label style={{ 
              display: 'block', 
              fontSize: '16px', 
              fontWeight: '600', 
              color: '#2d3436', 
              marginBottom: '16px',
              fontFamily: 'Fredoka, sans-serif'
            }}>
              Common Allergens
            </label>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', 
              gap: '12px' 
            }}>
              {commonAllergens.map((allergen) => (
                <button
                  key={allergen}
                  onClick={() => 
                    newProfile.allergens.includes(allergen) 
                      ? removeAllergenFromProfile(allergen)
                      : addAllergenToProfile(allergen)
                  }
                  style={{
                    background: newProfile.allergens.includes(allergen) 
                      ? 'linear-gradient(135deg, #ff6b6b, #ee5a52)' 
                      : 'white',
                    color: newProfile.allergens.includes(allergen) ? 'white' : '#636e72',
                    border: newProfile.allergens.includes(allergen) 
                      ? '2px solid transparent' 
                      : '2px solid #f0f0f0',
                    borderRadius: '16px',
                    padding: '12px 16px',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    fontFamily: 'Fredoka, sans-serif',
                    boxShadow: newProfile.allergens.includes(allergen) 
                      ? '0 4px 16px rgba(255, 107, 107, 0.3)' 
                      : '0 2px 8px rgba(0, 0, 0, 0.05)'
                  }}
                  onMouseEnter={(e) => {
                    if (!newProfile.allergens.includes(allergen)) {
                      e.currentTarget.style.borderColor = '#667eea';
                      e.currentTarget.style.transform = 'translateY(-1px)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!newProfile.allergens.includes(allergen)) {
                      e.currentTarget.style.borderColor = '#f0f0f0';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }
                  }}
                >
                  {allergen}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Allergen Input */}
          <div style={{ marginBottom: '32px' }}>
            <label style={{ 
              display: 'block', 
              fontSize: '16px', 
              fontWeight: '600', 
              color: '#2d3436', 
              marginBottom: '12px',
              fontFamily: 'Fredoka, sans-serif'
            }}>
              Add Custom Allergen
            </label>
            <div style={{ display: 'flex', gap: '12px' }}>
              <input
                type="text"
                value={newAllergen}
                onChange={(e) => setNewAllergen(e.target.value)}
                placeholder="Type custom allergen..."
                style={{
                  flex: 1,
                  padding: '16px 20px',
                  border: '2px solid #f0f0f0',
                  borderRadius: '16px',
                  fontSize: '16px',
                  fontFamily: 'Fredoka, sans-serif',
                  background: '#f8f9fa',
                  outline: 'none',
                  transition: 'all 0.3s ease'
                }}
                onKeyPress={(e) => e.key === 'Enter' && addCustomAllergen()}
                onFocus={(e) => {
                  e.target.style.borderColor = '#667eea';
                  e.target.style.boxShadow = '0 0 0 4px rgba(102, 126, 234, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#f0f0f0';
                  e.target.style.boxShadow = 'none';
                }}
              />
              <button
                onClick={addCustomAllergen}
                style={{
                  background: 'linear-gradient(135deg, #00d084, #26de81)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '16px',
                  padding: '16px 24px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '16px',
                  fontFamily: 'Fredoka, sans-serif',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 16px rgba(0, 208, 132, 0.3)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 208, 132, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 208, 132, 0.3)';
                }}
              >
                Add
              </button>
            </div>
          </div>

          {/* Selected Allergens */}
          {newProfile.allergens.length > 0 && (
            <div style={{ marginBottom: '32px' }}>
              <label style={{ 
                display: 'block', 
                fontSize: '16px', 
                fontWeight: '600', 
                color: '#2d3436', 
                marginBottom: '12px',
                fontFamily: 'Fredoka, sans-serif'
              }}>
                Selected Allergens ({newProfile.allergens.length})
              </label>
              <div style={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                gap: '12px' 
              }}>
                {newProfile.allergens.map((allergen, index) => (
                  <span 
                    key={index} 
                    style={{ 
                      background: 'linear-gradient(135deg, #ff6b6b, #ee5a52)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '16px',
                      padding: '12px 20px',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      position: 'relative',
                      paddingRight: '40px',
                      fontFamily: 'Fredoka, sans-serif',
                      boxShadow: '0 4px 16px rgba(255, 107, 107, 0.3)',
                      transition: 'all 0.3s ease'
                    }}
                    onClick={() => removeAllergenFromProfile(allergen)}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-1px)';
                      e.currentTarget.style.boxShadow = '0 8px 24px rgba(255, 107, 107, 0.4)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 4px 16px rgba(255, 107, 107, 0.3)';
                    }}
                  >
                    {allergen}
                    <span style={{ 
                      position: 'absolute', 
                      right: '12px', 
                      fontSize: '16px',
                      fontWeight: 'bold',
                      top: '50%',
                      transform: 'translateY(-50%)'
                    }}>
                      ×
                    </span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '16px' }}>
            <button
              onClick={() => {
                setIsCreating(false);
                setNewProfile({ name: '', allergens: [] });
                setNewAllergen('');
              }}
              style={{
                flex: 1,
                background: 'white',
                color: '#636e72',
                border: '2px solid #f0f0f0',
                borderRadius: '20px',
                padding: '20px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                fontFamily: 'Fredoka, sans-serif',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#636e72';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#f0f0f0';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Cancel
            </button>
            <button
              onClick={handleCreateProfile}
              disabled={!newProfile.name.trim() || newProfile.allergens.length === 0}
              style={{
                flex: 1,
                background: newProfile.name.trim() && newProfile.allergens.length > 0 
                  ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
                  : '#f0f0f0',
                color: newProfile.name.trim() && newProfile.allergens.length > 0 
                  ? 'white' 
                  : '#636e72',
                border: 'none',
                borderRadius: '20px',
                padding: '20px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: newProfile.name.trim() && newProfile.allergens.length > 0 
                  ? 'pointer' 
                  : 'not-allowed',
                fontFamily: 'Fredoka, sans-serif',
                transition: 'all 0.3s ease',
                boxShadow: newProfile.name.trim() && newProfile.allergens.length > 0 
                  ? '0 8px 24px rgba(102, 126, 234, 0.3)' 
                  : 'none'
              }}
              onMouseEnter={(e) => {
                if (newProfile.name.trim() && newProfile.allergens.length > 0) {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 12px 32px rgba(102, 126, 234, 0.4)';
                }
              }}
              onMouseLeave={(e) => {
                if (newProfile.name.trim() && newProfile.allergens.length > 0) {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(102, 126, 234, 0.3)';
                }
              }}
            >
              Create Profile
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileManager;