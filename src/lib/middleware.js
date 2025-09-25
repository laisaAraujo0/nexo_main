import { verifyToken } from './auth'
import { prisma } from './prisma'

export async function authenticateUser(request) {
  try {
    const authHeader = request.headers.get('authorization')
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return { error: 'Token não fornecido', status: 401 }
    }

    const token = authHeader.substring(7)
    const decoded = verifyToken(token)

    if (!decoded) {
      return { error: 'Token inválido', status: 401 }
    }

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: { id: true, name: true, email: true }
    })

    if (!user) {
      return { error: 'Usuário não encontrado', status: 401 }
    }

    return { user }
  } catch (error) {
    return { error: 'Erro de autenticação', status: 401 }
  }
}

