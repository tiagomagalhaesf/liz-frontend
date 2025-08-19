import { useState, useEffect } from 'react'
import Onboarding from './components/Onboarding.jsx'
import Dashboard from './components/Dashboard.jsx'
import Settings from './components/Settings.jsx'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('loading')
  const [isConfigured, setIsConfigured] = useState(false)

  useEffect(() => {
    checkConfiguration()
  }, [])

  const checkConfiguration = async () => {
    try {
      const response = await fetch('/api/clinic')
      if (response.ok) {
        const clinic = await response.json()
        if (clinic.name && clinic.doctor_name) {
          setIsConfigured(true)
          setCurrentView('dashboard')
        } else {
          setCurrentView('onboarding')
        }
      } else {
        setCurrentView('onboarding')
      }
    } catch (error) {
      console.error('Erro ao verificar configuração:', error)
      setCurrentView('onboarding')
    }
  }

  const handleOnboardingComplete = () => {
    setIsConfigured(true)
    setCurrentView('dashboard')
  }

  const handleOpenSettings = () => {
    setCurrentView('settings')
  }

  const handleBackToDashboard = () => {
    setCurrentView('dashboard')
  }

  if (currentView === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando LIZ...</p>
        </div>
      </div>
    )
  }

  if (currentView === 'onboarding') {
    return <Onboarding onComplete={handleOnboardingComplete} />
  }

  if (currentView === 'settings') {
    return <Settings onBack={handleBackToDashboard} />
  }

  return <Dashboard onOpenSettings={handleOpenSettings} />
}

export default App
