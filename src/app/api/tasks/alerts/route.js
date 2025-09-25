import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { authenticateUser } from '@/lib/middleware'

export async function GET(request) {
  try {
    const auth = await authenticateUser(request)
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    const now = new Date()
    const tomorrow = new Date(now)
    tomorrow.setDate(tomorrow.getDate() + 1)
    
    const nextWeek = new Date(now)
    nextWeek.setDate(nextWeek.getDate() + 7)

    // Tarefas atrasadas
    const overdueTasks = await prisma.task.findMany({
      where: {
        userId: auth.user.id,
        completed: false,
        dueDate: { lt: now }
      },
      include: {
        subject: {
          select: { name: true, color: true }
        }
      },
      orderBy: { dueDate: 'asc' }
    })

    // Tarefas que vencem hoje
    const dueTodayTasks = await prisma.task.findMany({
      where: {
        userId: auth.user.id,
        completed: false,
        dueDate: {
          gte: new Date(now.getFullYear(), now.getMonth(), now.getDate()),
          lt: tomorrow
        }
      },
      include: {
        subject: {
          select: { name: true, color: true }
        }
      },
      orderBy: { dueDate: 'asc' }
    })

    // Tarefas que vencem amanhã
    const dueTomorrowTasks = await prisma.task.findMany({
      where: {
        userId: auth.user.id,
        completed: false,
        dueDate: {
          gte: tomorrow,
          lt: new Date(tomorrow.getTime() + 24 * 60 * 60 * 1000)
        }
      },
      include: {
        subject: {
          select: { name: true, color: true }
        }
      },
      orderBy: { dueDate: 'asc' }
    })

    // Tarefas que vencem na próxima semana
    const dueThisWeekTasks = await prisma.task.findMany({
      where: {
        userId: auth.user.id,
        completed: false,
        dueDate: {
          gte: new Date(tomorrow.getTime() + 24 * 60 * 60 * 1000),
          lt: nextWeek
        }
      },
      include: {
        subject: {
          select: { name: true, color: true }
        }
      },
      orderBy: { dueDate: 'asc' }
    })

    return NextResponse.json({
      overdue: overdueTasks,
      dueToday: dueTodayTasks,
      dueTomorrow: dueTomorrowTasks,
      dueThisWeek: dueThisWeekTasks,
      totalAlerts: overdueTasks.length + dueTodayTasks.length + dueTomorrowTasks.length
    })

  } catch (error) {
    console.error('Erro ao buscar alertas:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}

