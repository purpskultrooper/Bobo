import { useState, useEffect } from 'react'
import { useStore } from './store/useStore'
import ProfileManager from './components/ProfileManager'
import MenuInput from './components/MenuInput'
import ScanResultsModal from './components/ScanResultsModal'
import './styles/mobile-app.css'

function App() {
  const { loadData, profiles, activeProfile } = useStore()
  const [activeTab, setActiveTab] = useState<'home' | 'scan' | 'profile'>('home')
  const [showResults, setShowResults] = useState(false)

  useEffect(() => {
    loadData()
  }, [loadData])

  const switchTab = (tabName: string) => {
    setActiveTab(tabName as typeof activeTab)
    
    // Add haptic feedback simulation
    if (navigator.vibrate) {
      navigator.vibrate(10)
    }
  }

  const handleScanComplete = () => {
    setShowResults(true)
  }

  return (
    <div className="app-container">
      {/* Header */}
      <header className="header">
        <h1 className="app-title">MY ALLERGY</h1>
        <div className="app-subtitle">BUDDY</div>
      </header>

      {/* Main Content */}
      <main className="content">
        {/* Home Section */}
        {activeTab === 'home' && (
          <div className="content-section active">
            {/* Profile Section */}
            <section className="profile-section">
              <h2 className="section-title">Your Profile</h2>
              <ProfileManager />
            </section>

            {/* Updated Stats */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number">{profiles.length}</div>
                <div className="stat-label">Total Profiles</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">{activeProfile?.allergens.length || 0}</div>
                <div className="stat-label">Active Allergens</div>
              </div>
            </div>

            {/* Action Cards */}
            <div className="action-grid">
              <button className="action-card scan" onClick={() => switchTab('scan')}>
                <div className="action-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                    <circle cx="12" cy="13" r="4"/>
                  </svg>
                </div>
                <div className="action-title">Scan Menu</div>
                <div className="action-description">Quickly scan restaurant menus for allergen information</div>
              </button>
              <button className="action-card results" onClick={() => switchTab('profile')}>
                <div className="action-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                </div>
                <div className="action-title">Manage Profiles</div>
                <div className="action-description">Create and edit your allergen profiles</div>
              </button>
            </div>

            {/* Recent Scans */}
            <section>
              <h2 className="section-title">Recent Scans</h2>
              <div className="recent-item">
                <div className="recent-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
                    <line x1="9" y1="9" x2="9.01" y2="9"/>
                    <line x1="15" y1="9" x2="15.01" y2="9"/>
                  </svg>
                </div>
                <div className="recent-info">
                  <h4>Tony's Pizza Menu</h4>
                  <p>3 safe options found • 2 hours ago</p>
                </div>
              </div>
              <div className="recent-item">
                <div className="recent-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M7 21h10l2-7H5z"/>
                    <path d="M12 5v9"/>
                    <path d="M8 8l4-4 4 4"/>
                  </svg>
                </div>
                <div className="recent-info">
                  <h4>Ramen House Menu</h4>
                  <p>1 safe option found • Yesterday</p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Scan Section */}
        {activeTab === 'scan' && (
          <div className="content-section active">
            <section>
              <h2 className="section-title">Scan Menu</h2>
              <MenuInput onScanComplete={handleScanComplete} />
            </section>
          </div>
        )}

        {/* Profile Section */}
        {activeTab === 'profile' && (
          <div className="content-section active">
            <section>
              <h2 className="section-title">Manage Profiles</h2>
              <ProfileManager />
            </section>
          </div>
        )}
      </main>

      {/* Floating Action Button */}
      <button className="fab" onClick={() => switchTab('scan')}>
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
          <circle cx="12" cy="13" r="4"/>
        </svg>
      </button>

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        <button className={`nav-item ${activeTab === 'home' ? 'active' : ''}`} onClick={() => switchTab('home')}>
          <div className="nav-icon">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <polyline points="9,22 9,12 15,12 15,22"/>
            </svg>
          </div>
          <div className="nav-label">Home</div>
        </button>
        <button className={`nav-item ${activeTab === 'scan' ? 'active' : ''}`} onClick={() => switchTab('scan')}>
          <div className="nav-icon">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
              <circle cx="12" cy="13" r="4"/>
            </svg>
          </div>
          <div className="nav-label">Scan</div>
        </button>
        <button className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => switchTab('profile')}>
          <div className="nav-icon">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </div>
          <div className="nav-label">Profile</div>
        </button>
      </nav>

      {/* Scan Results Modal */}
      <ScanResultsModal 
        isOpen={showResults} 
        onClose={() => setShowResults(false)} 
      />
    </div>
  )
}

export default App
