import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Switch } from '@/components/ui/switch.jsx'
import { Label } from '@/components/ui/label.jsx'
import { 
  Users, 
  Calendar, 
  MessageSquare, 
  Settings, 
  Bot, 
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react'

export default function Dashboard({ onOpenSettings }) {
  const [stats, setStats] = useState({
    totalPatients: 0,
    todayAppointments: 0,
    pendingConfirmations: 0,
    totalConversations: 0
  })
  const [botActive, setBotActive] = useState(true)
  const [recentAppointments, setRecentAppointments] = useState([])
  const [recentConversations, setRecentConversations] = useState([])

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      // Buscar estatísticas
      const [patientsRes, appointmentsRes, todayAppointmentsRes] = await Promise.all([
        fetch('/api/patients'),
        fetch('/api/appointments'),
        fetch('/api/appointments/today')
      ])

      const patients = await patientsRes.json()
      const appointments = await appointmentsRes.json()
      const todayAppointments = await todayAppointmentsRes.json()

      const pendingConfirmations = appointments.filter(
        apt => apt.status === 'scheduled' && !apt.confirmation_received
      ).length

      setStats({
        totalPatients: patients.length,
        todayAppointments: todayAppointments.length,
        pendingConfirmations,
        totalConversations: patients.reduce((sum, patient) => sum + (patient.conversations?.length || 0), 0)
      })

      setRecentAppointments(appointments.slice(0, 5))

      // Buscar informações da clínica para status do bot
      const clinicRes = await fetch('/api/clinic')
      if (clinicRes.ok) {
        const clinic = await clinicRes.json()
        setBotActive(clinic.bot_active)
      }
    } catch (error) {
      console.error('Erro ao buscar dados do dashboard:', error)
    }
  }

  const toggleBot = async () => {
    try {
      const response = await fetch('/api/clinic/bot-status', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ bot_active: !botActive })
      })

      if (response.ok) {
        setBotActive(!botActive)
      }
    } catch (error) {
      console.error('Erro ao alterar status do bot:', error)
    }
  }

  const getStatusBadge = (status) => {
    const statusConfig = {
      scheduled: { color: 'bg-yellow-100 text-yellow-800', text: 'Agendado' },
      confirmed: { color: 'bg-green-100 text-green-800', text: 'Confirmado' },
      cancelled: { color: 'bg-red-100 text-red-800', text: 'Cancelado' },
      completed: { color: 'bg-blue-100 text-blue-800', text: 'Concluído' },
      no_show: { color: 'bg-gray-100 text-gray-800', text: 'Faltou' }
    }

    const config = statusConfig[status] || statusConfig.scheduled
    return (
      <Badge className={config.color}>
        {config.text}
      </Badge>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard LIZ</h1>
            <p className="text-gray-600">Painel de controle da sua assistente virtual</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Bot className={`h-5 w-5 ${botActive ? 'text-green-600' : 'text-red-600'}`} />
              <Label htmlFor="bot-toggle">Bot {botActive ? 'Ativo' : 'Inativo'}</Label>
              <Switch
                id="bot-toggle"
                checked={botActive}
                onCheckedChange={toggleBot}
              />
            </div>
            <Button onClick={onOpenSettings} variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Configurações
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total de Pacientes</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalPatients}</div>
              <p className="text-xs text-muted-foreground">
                Pacientes cadastrados
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Consultas Hoje</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.todayAppointments}</div>
              <p className="text-xs text-muted-foreground">
                Agendamentos para hoje
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Confirmações Pendentes</CardTitle>
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.pendingConfirmations}</div>
              <p className="text-xs text-muted-foreground">
                Aguardando confirmação
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Conversas</CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalConversations}</div>
              <p className="text-xs text-muted-foreground">
                Mensagens processadas
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Appointments */}
          <Card>
            <CardHeader>
              <CardTitle>Próximos Agendamentos</CardTitle>
              <CardDescription>
                Consultas agendadas nos próximos dias
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentAppointments.length > 0 ? (
                  recentAppointments.map((appointment) => (
                    <div key={appointment.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{appointment.patient_name}</p>
                        <p className="text-sm text-gray-600">
                          {new Date(appointment.appointment_date).toLocaleString('pt-BR')}
                        </p>
                        <p className="text-xs text-gray-500">{appointment.appointment_type}</p>
                      </div>
                      <div className="text-right">
                        {getStatusBadge(appointment.status)}
                        {appointment.confirmation_requested && !appointment.confirmation_received && (
                          <p className="text-xs text-yellow-600 mt-1">Aguardando confirmação</p>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-4">Nenhum agendamento encontrado</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Bot Status */}
          <Card>
            <CardHeader>
              <CardTitle>Status da LIZ</CardTitle>
              <CardDescription>
                Informações sobre o funcionamento da assistente virtual
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Bot className={`h-8 w-8 ${botActive ? 'text-green-600' : 'text-red-600'}`} />
                    <div>
                      <p className="font-medium">Assistente Virtual</p>
                      <p className="text-sm text-gray-600">
                        {botActive ? 'Ativa e respondendo' : 'Inativa'}
                      </p>
                    </div>
                  </div>
                  <div>
                    {botActive ? (
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    ) : (
                      <XCircle className="h-6 w-6 text-red-600" />
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Clock className="h-8 w-8 text-blue-600" />
                    <div>
                      <p className="font-medium">Horário de Funcionamento</p>
                      <p className="text-sm text-gray-600">
                        Seg-Sex: 08:00 - 18:00
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" onClick={onOpenSettings}>
                    Configurar
                  </Button>
                </div>

                <div className="p-3 bg-blue-50 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2">Funcionalidades Ativas</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>✓ Processamento de texto</li>
                    <li>✓ Processamento de áudio</li>
                    <li>✓ Processamento de imagens</li>
                    <li>✓ Agendamento automático</li>
                    <li>✓ Confirmação de consultas</li>
                    <li>✓ Follow-up de pacientes</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

