import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { authenticateUser } from '@/lib/middleware'

// GET - Listar disciplinas do usuário
export async function GET(request) {
  try {
    const auth = await authenticateUser(request)
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    const subjects = await prisma.subject.findMany({
      where: { userId: auth.user.id },
      include: {
        _count: {
          select: { tasks: true }
        }
      },
      orderBy: { name: 'asc' }
    })

    return NextResponse.json(subjects)
  } catch (error) {
    console.error('Erro ao buscar disciplinas:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}

// POST - Criar nova disciplina
export async function POST(request) {
  try {
    const auth = await authenticateUser(request)
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    const { name, color } = await request.json()

    if (!name) {
      return NextResponse.json(
        { error: 'Nome da disciplina é obrigatório' },
        { status: 400 }
      )
    }

    const subject = await prisma.subject.create({
      data: {
        name,
        color: color || '#3B82F6',
        userId: auth.user.id
      }
    })

    return NextResponse.json(subject, { status: 201 })
  } catch (error) {
    console.error('Erro ao criar disciplina:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}

