import { z } from "zod"

// Auth Schemas
export const LoginSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "Senha deve ter no mínimo 6 caracteres"),
})

export type ILoginInput = z.infer<typeof LoginSchema>

export const RegisterSchema = z
  .object({
    email: z.string().email("Email inválido"),
    name: z.string().min(3, "Nome deve ter no mínimo 3 caracteres"),
    password: z.string().min(6, "Senha deve ter no mínimo 6 caracteres"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Senhas não coincidem",
    path: ["confirmPassword"],
  })

export type IRegisterInput = z.infer<typeof RegisterSchema>

// Technician Schemas
export const TechnicianSchema = z.object({
  name: z.string().min(3, "Nome deve ter no mínimo 3 caracteres"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(10, "Telefone inválido"),
  cpf: z.string().length(11, "CPF deve ter 11 dígitos"),
  document: z.string().optional(),
})

export type ITechnicianInput = z.infer<typeof TechnicianSchema>

// Client Schemas
export const ClientSchema = z.object({
  name: z.string().min(3, "Nome deve ter no mínimo 3 caracteres"),
  email: z.string().email("Email inválido").optional().or(z.literal("")),
  phone: z.string().optional(),
  address: z.string().optional(),
  neighborhood: z.string().optional(),
})

export type IClientInput = z.infer<typeof ClientSchema>

// Installation Schemas
export const InstallationSchema = z.object({
  technicianId: z.string().min(1, "Técnico é obrigatório"),
  clientId: z.string().min(1, "Cliente é obrigatório"),
  serviceType: z.enum([
    "NEW_ACCESS",
    "NEW_ACCESS_MESH",
    "NEW_ACCESS_TV",
    "NEW_ACCESS_MESH_TV",
    "ADDRESS_CHANGE",
    "DROP_CHANGE",
  ]),
  neighborhood: z.string().min(2, "Bairro é obrigatório"),
  address: z.string().optional(),
  description: z.string().optional(),
  estimatedValue: z
    .number()
    .min(0, "Valor deve ser maior ou igual a 0")
    .or(z.string().transform((v) => parseFloat(v))),
  scheduledDate: z.coerce.date().optional(),
})

export type IInstallationInput = z.infer<typeof InstallationSchema>

export const UpdateInstallationStatusSchema = z.object({
  status: z.enum(["PENDING", "IN_PROGRESS", "COMPLETED", "CANCELLED", "RESCHEDULED"]),
})

export type IUpdateInstallationStatusInput = z.infer<typeof UpdateInstallationStatusSchema>
