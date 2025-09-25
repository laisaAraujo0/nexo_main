import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { authenticateUser } from '@/lib/middleware'

// GET - Listar tarefas do usuário
export async function GET(request) {
  try {
    const auth = await authenticateUser(request)
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    const { searchParams } = new URL(request.url)
    const filter = searchParams.get('filter') // todas, pendentes, concluidas, atrasadas
    const subjectId = searchParams.get('subjectId')

    let whereClause = { userId: auth.user.id }

    // Aplicar filtros
    if (filter === 'pendentes') {
      whereClause.completed = false
    } else if (filter === 'concluidas') {
      whereClause.completed = true
    } else if (filter === 'atrasadas') {
      whereClause.completed = false
      whereClause.dueDate = { lt: new Date() }
    }

    if (subjectId) {
      whereClause.subjectId = subjectId
    }

    const tasks = await prisma.task.findMany({
      where: whereClause,
      include: {
        subject: {
          select: { name: true, color: true }
        }
      },
      orderBy: [
        { completed: 'asc' },
        { dueDate: 'asc' }
      ]
    })

    return NextResponse.json(tasks)
  } catch (error) {
    console.error('Erro ao buscar tarefas:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}

// POST - Criar nova tarefa
export async function POST(request) {
  try {
    const auth = await authenticateUser(request)
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    const { title, description, type, dueDate, priority, subjectId } = await request.json()

    if (!title || !type || !dueDate || !subjectId) {
      return NextResponse.json(
        { error: 'Título, tipo, data de entrega e disciplina são obrigatórios' },
        { status: 400 }
      )
    }

    // Verificar se a disciplina pertence ao usuário
    const subject = await prisma.subject.findFirst({
      where: { id: subjectId, userId: auth.user.id }
    })

    if (!subject) {
      return NextResponse.json(
        { error: 'Disciplina não encontrada' },
        { status: 404 }
      )
    }

    const task = await prisma.task.create({
      data: {
        title,
        description,
        type,
        dueDate: new Date(dueDate),
        priority: priority || 'MEDIUM',
        userId: auth.user.id,
        subjectId
      },
      include: {
        subject: {
          select: { name: true, color: true }
        }
      }
    })

    return NextResponse.json(task, { status: 201 })
  } catch (error) {
    console.error('Erro ao criar tarefa:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}

