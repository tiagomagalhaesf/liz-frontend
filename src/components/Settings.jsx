import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Switch } from '@/components/ui/switch.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { ArrowLeft, Save, Bot, Clock, DollarSign, Settings as SettingsIcon } from 'lucide-react'

export default function Settings({ onBack }) {
  const [clinicData, setClinicData] = useState({
    name: '',
    specialty: '',
    doctor_name: '',
    address: '',
    phone: '',
    email: '',
    consultation_price: '',
    return_conditions: '',
    bot_active: true,
    working_hours: {},
    bot_schedule: {}
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchClinicData()
  }, [])

  const fetchClinicData = async () => {
    try {
      const response = await fetch('/api/clinic')
      if (response.ok) {
        const data = await response.json()
        setClinicData(data)
      }
    } catch (error) {
      console.error('Erro ao buscar dados da clínica:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (field, value) => {
    setClinicData(prev => ({ ...prev, [field]: value }))
  }

  const handleWorkingHoursChange = (day, field, value) => {
    setClinicData(prev => ({
      ...prev,
      working_hours: {
        ...prev.working_hours,
        [day]: { ...prev.working_hours[day], [field]: value }
      }
    }))
  }

  const handleBotScheduleChange = (day, field, value) => {
    setClinicData(prev => ({
      ...prev,
      bot_schedule: {
        ...prev.bot_schedule,
        [day]: { ...prev.bot_schedule[day], [field]: value }
      }
    }))
  }

  const saveSettings = async () => {
    setSaving(true)
    try {
      const response = await fetch('/api/clinic/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(clinicData)
      })

      if (response.ok) {
        alert('Configurações salvas com sucesso!')
      } else {
        alert('Erro ao salvar configurações')
      }
    } catch (error) {
      console.error('Erro ao salvar:', error)
      alert('Erro ao salvar configurações')
    } finally {
      setSaving(false)
    }
  }

  const saveBotStatus = async () => {
    setSaving(true)
    try {
      const response = await fetch('/api/clinic/bot-status', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          bot_active: clinicData.bot_active,
          bot_schedule: clinicData.bot_schedule 
        })
      })

      if (response.ok) {
        alert('Status do bot atualizado com sucesso!')
      } else {
        alert('Erro ao atualizar status do bot')
      }
    } catch (error) {
      console.error('Erro ao salvar:', error)
      alert('Erro ao atualizar status do bot')
    } finally {
      setSaving(false)
    }
  }

  const dayNames = {
    monday: 'Segunda-feira',
    tuesday: 'Terça-feira',
    wednesday: 'Quarta-feira',
    thursday: 'Quinta-feira',
    friday: 'Sexta-feira',
    saturday: 'Sábado',
    sunday: 'Domingo'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p>Carregando configurações...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Button variant="outline" onClick={onBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Configurações</h1>
              <p className="text-gray-600">Gerencie as configurações da LIZ</p>
            </div>
          </div>
        </div>

        <Tabs defaultValue="clinic" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="clinic">
              <SettingsIcon className="h-4 w-4 mr-2" />
              Clínica
            </TabsTrigger>
            <TabsTrigger value="bot">
              <Bot className="h-4 w-4 mr-2" />
              Bot
            </TabsTrigger>
            <TabsTrigger value="schedule">
              <Clock className="h-4 w-4 mr-2" />
              Horários
            </TabsTrigger>
          </TabsList>

          {/* Configurações da Clínica */}
          <TabsContent value="clinic">
            <Card>
              <CardHeader>
                <CardTitle>Informações da Clínica</CardTitle>
                <CardDescription>
                  Configure as informações básicas da sua clínica
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome da Clínica</Label>
                    <Input
                      id="name"
                      value={clinicData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="specialty">Especialidade</Label>
                    <Input
                      id="specialty"
                      value={clinicData.specialty}
                      onChange={(e) => handleInputChange('specialty', e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="doctor_name">Nome do Médico</Label>
                  <Input
                    id="doctor_name"
                    value={clinicData.doctor_name}
                    onChange={(e) => handleInputChange('doctor_name', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Endereço</Label>
                  <Textarea
                    id="address"
                    value={clinicData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefone</Label>
                    <Input
                      id="phone"
                      value={clinicData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={clinicData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="consultation_price">Preço da Consulta (R$)</Label>
                  <Input
                    id="consultation_price"
                    type="number"
                    value={clinicData.consultation_price}
                    onChange={(e) => handleInputChange('consultation_price', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="return_conditions">Condições de Retorno</Label>
                  <Textarea
                    id="return_conditions"
                    value={clinicData.return_conditions}
                    onChange={(e) => handleInputChange('return_conditions', e.target.value)}
                  />
                </div>

                <Button onClick={saveSettings} disabled={saving}>
                  <Save className="h-4 w-4 mr-2" />
                  {saving ? 'Salvando...' : 'Salvar Configurações'}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Configurações do Bot */}
          <TabsContent value="bot">
            <Card>
              <CardHeader>
                <CardTitle>Configurações da LIZ</CardTitle>
                <CardDescription>
                  Configure o comportamento da assistente virtual
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h3 className="font-medium">Status da Assistente</h3>
                    <p className="text-sm text-gray-600">
                      Ative ou desative a LIZ para atendimento automático
                    </p>
                  </div>
                  <Switch
                    checked={clinicData.bot_active}
                    onCheckedChange={(checked) => handleInputChange('bot_active', checked)}
                  />
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Horários de Funcionamento da LIZ</h3>
                  <p className="text-sm text-gray-600">
                    Configure quando a LIZ deve estar ativa para atender os pacientes
                  </p>
                  
                  {Object.entries(dayNames).map(([day, dayName]) => (
                    <div key={day} className="flex items-center space-x-4 p-3 border rounded-lg">
                      <div className="w-32">
                        <Label className="text-sm font-medium">{dayName}</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch
                          checked={clinicData.bot_schedule[day]?.active || false}
                          onCheckedChange={(checked) => handleBotScheduleChange(day, 'active', checked)}
                        />
                        <Label className="text-sm">Ativo</Label>
                      </div>
                      {clinicData.bot_schedule[day]?.active && (
                        <>
                          <Input
                            type="time"
                            value={clinicData.bot_schedule[day]?.start || '08:00'}
                            onChange={(e) => handleBotScheduleChange(day, 'start', e.target.value)}
                            className="w-32"
                          />
                          <span>até</span>
                          <Input
                            type="time"
                            value={clinicData.bot_schedule[day]?.end || '18:00'}
                            onChange={(e) => handleBotScheduleChange(day, 'end', e.target.value)}
                            className="w-32"
                          />
                        </>
                      )}
                    </div>
                  ))}
                </div>

                <Button onClick={saveBotStatus} disabled={saving}>
                  <Save className="h-4 w-4 mr-2" />
                  {saving ? 'Salvando...' : 'Salvar Configurações do Bot'}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Configurações de Horários */}
          <TabsContent value="schedule">
            <Card>
              <CardHeader>
                <CardTitle>Horários de Funcionamento</CardTitle>
                <CardDescription>
                  Configure os horários de funcionamento da clínica
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.entries(dayNames).map(([day, dayName]) => (
                  <div key={day} className="flex items-center space-x-4 p-3 border rounded-lg">
                    <div className="w-32">
                      <Label className="text-sm font-medium">{dayName}</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={clinicData.working_hours[day]?.active || false}
                        onCheckedChange={(checked) => handleWorkingHoursChange(day, 'active', checked)}
                      />
                      <Label className="text-sm">Ativo</Label>
                    </div>
                    {clinicData.working_hours[day]?.active && (
                      <>
                        <Input
                          type="time"
                          value={clinicData.working_hours[day]?.start || '08:00'}
                          onChange={(e) => handleWorkingHoursChange(day, 'start', e.target.value)}
                          className="w-32"
                        />
                        <span>até</span>
                        <Input
                          type="time"
                          value={clinicData.working_hours[day]?.end || '18:00'}
                          onChange={(e) => handleWorkingHoursChange(day, 'end', e.target.value)}
                          className="w-32"
                        />
                      </>
                    )}
                  </div>
                ))}

                <Button onClick={saveSettings} disabled={saving}>
                  <Save className="h-4 w-4 mr-2" />
                  {saving ? 'Salvando...' : 'Salvar Horários'}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

