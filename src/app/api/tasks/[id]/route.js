import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { authenticateUser } from '@/lib/middleware'

// PUT - Atualizar tarefa
export async function PUT(request, { params }) {
  try {
    const auth = await authenticateUser(request)
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    const { id } = params
    const data = await request.json()

    // Verificar se a tarefa pertence ao usuário
    const existingTask = await prisma.task.findFirst({
      where: { id, userId: auth.user.id }
    })

    if (!existingTask) {
      return NextResponse.json(
        { error: 'Tarefa não encontrada' },
        { status: 404 }
      )
    }

    // Se subjectId foi fornecido, verificar se pertence ao usuário
    if (data.subjectId) {
      const subject = await prisma.subject.findFirst({
        where: { id: data.subjectId, userId: auth.user.id }
      })

      if (!subject) {
        return NextResponse.json(
          { error: 'Disciplina não encontrada' },
          { status: 404 }
        )
      }
    }

    // Preparar dados para atualização
    const updateData = {}
    if (data.title !== undefined) updateData.title = data.title
    if (data.description !== undefined) updateData.description = data.description
    if (data.type !== undefined) updateData.type = data.type
    if (data.dueDate !== undefined) updateData.dueDate = new Date(data.dueDate)
    if (data.priority !== undefined) updateData.priority = data.priority
    if (data.completed !== undefined) updateData.completed = data.completed
    if (data.subjectId !== undefined) updateData.subjectId = data.subjectId

    const task = await prisma.task.update({
      where: { id },
      data: updateData,
      include: {
        subject: {
          select: { name: true, color: true }
        }
      }
    })

    return NextResponse.json(task)
  } catch (error) {
    console.error('Erro ao atualizar tarefa:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}

// DELETE - Excluir tarefa
export async function DELETE(request, { params }) {
  try {
    const auth = await authenticateUser(request)
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: auth.status })
    }

    const { id } = params

    // Verificar se a tarefa pertence ao usuário
    const existingTask = await prisma.task.findFirst({
      where: { id, userId: auth.user.id }
    })

    if (!existingTask) {
      return NextResponse.json(
        { error: 'Tarefa não encontrada' },
        { status: 404 }
      )
    }

    await prisma.task.delete({
      where: { id }
    })

    return NextResponse.json({ message: 'Tarefa excluída com sucesso' })
  } catch (error) {
    console.error('Erro ao excluir tarefa:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}

