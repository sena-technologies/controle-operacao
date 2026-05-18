// Global Types para o Projeto

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number
  page: number
  pageSize: number
  totalPages: number
}

// User Types
export interface IUser {
  id: string
  email: string
  name: string | null
  role: string
  createdAt: Date
  updatedAt: Date
}

export interface IAuthPayload {
  email: string
  password: string
}

export interface IAuthResponse {
  token: string
  user: IUser
}

// Technician Types
export interface ITechnician {
  id: string
  name: string
  email: string
  phone: string
  cpf: string
  document?: string
  createdAt: Date
  updatedAt: Date
}

// Client Types
export interface IClient {
  id: string
  name: string
  email?: string
  phone?: string
  address?: string
  neighborhood?: string
  createdAt: Date
  updatedAt: Date
}

// Installation Types
export enum ServiceType {
  NEW_ACCESS = "NEW_ACCESS",
  NEW_ACCESS_MESH = "NEW_ACCESS_MESH",
  NEW_ACCESS_TV = "NEW_ACCESS_TV",
  NEW_ACCESS_MESH_TV = "NEW_ACCESS_MESH_TV",
  ADDRESS_CHANGE = "ADDRESS_CHANGE",
  DROP_CHANGE = "DROP_CHANGE",
}

export enum InstallationStatus {
  PENDING = "PENDING",
  IN_PROGRESS = "IN_PROGRESS",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
  RESCHEDULED = "RESCHEDULED",
}

export interface IInstallation {
  id: string
  protocol: string
  technicianId: string
  clientId: string
  serviceType: ServiceType
  status: InstallationStatus
  neighborhood: string
  address?: string
  description?: string
  estimatedValue: number
  actualValue?: number
  scheduledDate?: Date
  completedAt?: Date
  createdAt: Date
  updatedAt: Date
}

// Commission Types
export interface ICommission {
  id: string
  technicianId: string
  amount: number
  description?: string
  referenceDate: Date
  paidAt?: Date
  createdAt: Date
  updatedAt: Date
}

// Dashboard Types
export interface IDashboardStats {
  totalInstallations: number
  completedToday: number
  pendingToday: number
  estimatedRevenue: number
  totalCommissions: number
  productivityMetrics: {
    completionRate: number
    averageCompletionTime: number
  }
}

export interface IDashboardChartData {
  month: string
  installations: number
  revenue: number
  commissions: number
}
