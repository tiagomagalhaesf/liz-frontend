import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Stethoscope, MapPin, Phone, Mail, User, DollarSign } from 'lucide-react'

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    specialty: '',
    doctor_name: '',
    address: '',
    phone: '',
    email: '',
    consultation_price: '',
    return_conditions: '',
    working_hours: {
      monday: { start: '08:00', end: '18:00', active: true },
      tuesday: { start: '08:00', end: '18:00', active: true },
      wednesday: { start: '08:00', end: '18:00', active: true },
      thursday: { start: '08:00', end: '18:00', active: true },
      friday: { start: '08:00', end: '18:00', active: true },
      saturday: { start: '08:00', end: '12:00', active: false },
      sunday: { start: '08:00', end: '12:00', active: false }
    },
    bot_schedule: {
      monday: { start: '08:00', end: '18:00', active: true },
      tuesday: { start: '08:00', end: '18:00', active: true },
      wednesday: { start: '08:00', end: '18:00', active: true },
      thursday: { start: '08:00', end: '18:00', active: true },
      friday: { start: '08:00', end: '18:00', active: true },
      saturday: { start: '08:00', end: '12:00', active: false },
      sunday: { start: '08:00', end: '12:00', active: false }
    }
  })

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleWorkingHoursChange = (day, field, value) => {
    setFormData(prev => ({
      ...prev,
      working_hours: {
        ...prev.working_hours,
        [day]: { ...prev.working_hours[day], [field]: value }
      }
    }))
  }

  const handleBotScheduleChange = (day, field, value) => {
    setFormData(prev => ({
      ...prev,
      bot_schedule: {
        ...prev.bot_schedule,
        [day]: { ...prev.bot_schedule[day], [field]: value }
      }
    }))
  }

  const handleSubmit = async () => {
    try {
      const response = await fetch('/api/clinic', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        onComplete()
      } else {
        console.error('Erro ao salvar dados da clínica')
      }
    } catch (error) {
      console.error('Erro:', error)
    }
  }

  const nextStep = () => setStep(step + 1)
  const prevStep = () => setStep(step - 1)

  const dayNames = {
    monday: 'Segunda-feira',
    tuesday: 'Terça-feira',
    wednesday: 'Quarta-feira',
    thursday: 'Quinta-feira',
    friday: 'Sexta-feira',
    saturday: 'Sábado',
    sunday: 'Domingo'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Stethoscope className="h-12 w-12 text-blue-600 mr-2" />
            <h1 className="text-4xl font-bold text-gray-900">LIZ</h1>
          </div>
          <p className="text-lg text-gray-600">Sua Assistente Virtual Inteligente</p>
          <div className="mt-4">
            <div className="flex justify-center space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`w-3 h-3 rounded-full ${
                    i <= step ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>
              {step === 1 && 'Informações da Clínica'}
              {step === 2 && 'Dados do Médico'}
              {step === 3 && 'Horários de Funcionamento'}
              {step === 4 && 'Configurações do Bot'}
            </CardTitle>
            <CardDescription>
              {step === 1 && 'Vamos começar com as informações básicas da sua clínica'}
              {step === 2 && 'Agora precisamos dos dados do médico e valores'}
              {step === 3 && 'Configure os horários de funcionamento da clínica'}
              {step === 4 && 'Por último, configure quando o bot deve estar ativo'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {step === 1 && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="name">Nome da Clínica</Label>
                  <Input
                    id="name"
                    placeholder="Ex: Clínica São José"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="specialty">Especialidade</Label>
                  <Input
                    id="specialty"
                    placeholder="Ex: Cardiologia, Pediatria, Clínica Geral"
                    value={formData.specialty}
                    onChange={(e) => handleInputChange('specialty', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Endereço</Label>
                  <Textarea
                    id="address"
                    placeholder="Endereço completo da clínica"
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefone</Label>
                    <Input
                      id="phone"
                      placeholder="(11) 99999-9999"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="contato@clinica.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                    />
                  </div>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="doctor_name">Nome do Médico</Label>
                  <Input
                    id="doctor_name"
                    placeholder="Dr. João Silva"
                    value={formData.doctor_name}
                    onChange={(e) => handleInputChange('doctor_name', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="consultation_price">Preço da Consulta (R$)</Label>
                  <Input
                    id="consultation_price"
                    type="number"
                    placeholder="150.00"
                    value={formData.consultation_price}
                    onChange={(e) => handleInputChange('consultation_price', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="return_conditions">Condições de Retorno</Label>
                  <Textarea
                    id="return_conditions"
                    placeholder="Ex: Retorno gratuito em até 15 dias para a mesma queixa"
                    value={formData.return_conditions}
                    onChange={(e) => handleInputChange('return_conditions', e.target.value)}
                  />
                </div>
              </>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Horários de Funcionamento</h3>
                {Object.entries(dayNames).map(([day, dayName]) => (
                  <div key={day} className="flex items-center space-x-4 p-3 border rounded-lg">
                    <div className="w-32">
                      <Label className="text-sm font-medium">{dayName}</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={formData.working_hours[day].active}
                        onChange={(e) => handleWorkingHoursChange(day, 'active', e.target.checked)}
                        className="rounded"
                      />
                      <Label className="text-sm">Ativo</Label>
                    </div>
                    {formData.working_hours[day].active && (
                      <>
                        <Input
                          type="time"
                          value={formData.working_hours[day].start}
                          onChange={(e) => handleWorkingHoursChange(day, 'start', e.target.value)}
                          className="w-32"
                        />
                        <span>até</span>
                        <Input
                          type="time"
                          value={formData.working_hours[day].end}
                          onChange={(e) => handleWorkingHoursChange(day, 'end', e.target.value)}
                          className="w-32"
                        />
                      </>
                    )}
                  </div>
                ))}
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Horários do Bot</h3>
                <p className="text-sm text-gray-600">
                  Configure quando a LIZ deve estar ativa para atender os pacientes automaticamente
                </p>
                {Object.entries(dayNames).map(([day, dayName]) => (
                  <div key={day} className="flex items-center space-x-4 p-3 border rounded-lg">
                    <div className="w-32">
                      <Label className="text-sm font-medium">{dayName}</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={formData.bot_schedule[day].active}
                        onChange={(e) => handleBotScheduleChange(day, 'active', e.target.checked)}
                        className="rounded"
                      />
                      <Label className="text-sm">Ativo</Label>
                    </div>
                    {formData.bot_schedule[day].active && (
                      <>
                        <Input
                          type="time"
                          value={formData.bot_schedule[day].start}
                          onChange={(e) => handleBotScheduleChange(day, 'start', e.target.value)}
                          className="w-32"
                        />
                        <span>até</span>
                        <Input
                          type="time"
                          value={formData.bot_schedule[day].end}
                          onChange={(e) => handleBotScheduleChange(day, 'end', e.target.value)}
                          className="w-32"
                        />
                      </>
                    )}
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-between pt-6">
              {step > 1 && (
                <Button variant="outline" onClick={prevStep}>
                  Anterior
                </Button>
              )}
              {step < 4 ? (
                <Button onClick={nextStep} className="ml-auto">
                  Próximo
                </Button>
              ) : (
                <Button onClick={handleSubmit} className="ml-auto">
                  Finalizar Configuração
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

