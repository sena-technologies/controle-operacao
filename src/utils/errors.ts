// Utilitários para tratamento de erros
export class ApiError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public details?: any
  ) {
    super(message)
    this.name = "ApiError"
  }
}

export class ValidationError extends ApiError {
  constructor(message: string, details?: any) {
    super(400, message, details)
    this.name = "ValidationError"
  }
}

export class NotFoundError extends ApiError {
  constructor(message: string = "Recurso não encontrado") {
    super(404, message)
    this.name = "NotFoundError"
  }
}

export class UnauthorizedError extends ApiError {
  constructor(message: string = "Não autorizado") {
    super(401, message)
    this.name = "UnauthorizedError"
  }
}

export class ForbiddenError extends ApiError {
  constructor(message: string = "Acesso proibido") {
    super(403, message)
    this.name = "ForbiddenError"
  }
}

export const handleError = (error: any) => {
  console.error("Error:", error)

  if (error instanceof ApiError) {
    return {
      success: false,
      statusCode: error.statusCode,
      message: error.message,
      details: error.details,
    }
  }

  return {
    success: false,
    statusCode: 500,
    message: error?.message || "Erro interno do servidor",
  }
}
