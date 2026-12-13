import { z } from 'zod'

export const createTodoSchema = z.object({
  title: z.string().min(2),
  content: z.string().min(1).max(100),
})

export type CreateTodoDto = z.infer<typeof createTodoSchema>
