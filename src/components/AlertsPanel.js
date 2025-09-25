'use client'

import { useState, useEffect } from 'react'
import { Bell, AlertTriangle, Clock, Calendar } from 'lucide-react'

export default function AlertsPanel({ isOpen, onClose }) {
  const [alerts, setAlerts] = useState({
    overdue: [],
    dueToday: [],
    dueTomorrow: [],
    dueThisWeek: [],
    totalAlerts: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (isOpen) {
      fetchAlerts()
    }
  }, [isOpen])

  const fetchAlerts = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/tasks/alerts', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response.ok) {
        const data = await response.json()
        setAlerts(data)
      }
    } catch (error) {
      console.error('Erro ao buscar alertas:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    })
  }

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit'
    })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center space-x-3">
            <Bell className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-semibold text-gray-900">
              Alertas de Tarefas
            </h2>
            {alerts.totalAlerts > 0 && (
              <span className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded-full">
                {alerts.totalAlerts}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            ×
          </button>
        </div>

        <div className="overflow-y-auto max-h-[60vh]">
          {loading ? (
            <div className="p-6 text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-2 text-gray-600">Carregando alertas...</p>
            </div>
          ) : (
            <div className="p-6 space-y-6">
              {/* Tarefas Atrasadas */}
              {alerts.overdue.length > 0 && (
                <div>
                  <div className="flex items-center space-x-2 mb-3">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                    <h3 className="font-semibold text-red-800">
                      Tarefas Atrasadas ({alerts.overdue.length})
                    </h3>
                  </div>
                  <div className="space-y-2">
                    {alerts.overdue.map(task => (
                      <div key={task.id} className="bg-red-50 border border-red-200 rounded-lg p-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-medium text-red-900">{task.title}</h4>
                            <p className="text-sm text-red-700">{task.subject.name}</p>
                          </div>
                          <span className="text-xs text-red-600 bg-red-100 px-2 py-1 rounded">
                            Venceu em {formatDate(task.dueDate)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tarefas que vencem hoje */}
              {alerts.dueToday.length > 0 && (
                <div>
                  <div className="flex items-center space-x-2 mb-3">
                    <Clock className="w-5 h-5 text-orange-600" />
                    <h3 className="font-semibold text-orange-800">
                      Vencem Hoje ({alerts.dueToday.length})
                    </h3>
                  </div>
                  <div className="space-y-2">
                    {alerts.dueToday.map(task => (
                      <div key={task.id} className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-medium text-orange-900">{task.title}</h4>
                            <p className="text-sm text-orange-700">{task.subject.name}</p>
                          </div>
                          <span className="text-xs text-orange-600 bg-orange-100 px-2 py-1 rounded">
                            Hoje
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tarefas que vencem amanhã */}
              {alerts.dueTomorrow.length > 0 && (
                <div>
                  <div className="flex items-center space-x-2 mb-3">
                    <Calendar className="w-5 h-5 text-yellow-600" />
                    <h3 className="font-semibold text-yellow-800">
                      Vencem Amanhã ({alerts.dueTomorrow.length})
                    </h3>
                  </div>
                  <div className="space-y-2">
                    {alerts.dueTomorrow.map(task => (
                      <div key={task.id} className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-medium text-yellow-900">{task.title}</h4>
                            <p className="text-sm text-yellow-700">{task.subject.name}</p>
                          </div>
                          <span className="text-xs text-yellow-600 bg-yellow-100 px-2 py-1 rounded">
                            Amanhã
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tarefas que vencem esta semana */}
              {alerts.dueThisWeek.length > 0 && (
                <div>
                  <div className="flex items-center space-x-2 mb-3">
                    <Calendar className="w-5 h-5 text-blue-600" />
                    <h3 className="font-semibold text-blue-800">
                      Vencem Esta Semana ({alerts.dueThisWeek.length})
                    </h3>
                  </div>
                  <div className="space-y-2">
                    {alerts.dueThisWeek.map(task => (
                      <div key={task.id} className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-medium text-blue-900">{task.title}</h4>
                            <p className="text-sm text-blue-700">{task.subject.name}</p>
                          </div>
                          <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded">
                            {formatTime(task.dueDate)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {alerts.totalAlerts === 0 && (
                <div className="text-center py-8">
                  <Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Nenhum alerta no momento
                  </h3>
                  <p className="text-gray-600">
                    Você está em dia com suas tarefas! 🎉
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

